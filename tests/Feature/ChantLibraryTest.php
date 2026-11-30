<?php

namespace Tests\Feature;

use App\Models\User;
use App\RecordingSplitter;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Mail\Events\MessageSending;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Tests\TestCase;

class ChantLibraryTest extends TestCase
{
    use RefreshDatabase;

    public function test_archived_notification_deletion_only_removes_selected_archived_notifications_owned_by_the_user(): void
    {
        config(['chants.admin_email' => null]);
        $user = User::factory()->create();
        $other = User::factory()->create();
        $selected = $user->notifications()->create(['id' => (string) Str::uuid(), 'type' => 'test', 'data' => [], 'archived_at' => now()]);
        $unselected = $user->notifications()->create(['id' => (string) Str::uuid(), 'type' => 'test', 'data' => [], 'archived_at' => now()]);
        $active = $user->notifications()->create(['id' => (string) Str::uuid(), 'type' => 'test', 'data' => []]);
        $foreign = $other->notifications()->create(['id' => (string) Str::uuid(), 'type' => 'test', 'data' => [], 'archived_at' => now()]);

        $this->actingAs($user)->postJson('/api/v1/notifications/archive/delete', [
            'ids' => [$selected->id, $active->id, $foreign->id],
        ])->assertOk()->assertJsonPath('deleted', 1);

        $this->assertDatabaseMissing('notifications', ['id' => $selected->id]);
        foreach ([$unselected, $active, $foreign] as $notification) {
            $this->assertDatabaseHas('notifications', ['id' => $notification->id]);
        }
    }

    public function test_archived_notification_deletion_requires_authentication_and_valid_selection(): void
    {
        $this->postJson('/api/v1/notifications/archive/delete', ['ids' => [(string) Str::uuid()]])->assertUnauthorized();
        config(['chants.admin_email' => null]);
        $this->actingAs(User::factory()->create());
        $this->postJson('/api/v1/notifications/archive/delete', ['ids' => []])->assertUnprocessable();
        $this->postJson('/api/v1/notifications/archive/delete', ['ids' => ['invalid-id']])->assertUnprocessable();
    }

    public function test_mark_all_notifications_read_preserves_pending_approvals_and_other_users_notifications(): void
    {
        config(['chants.admin_email' => null]);
        $user = User::factory()->create();
        $other = User::factory()->create();
        $ordinary = $user->notifications()->create(['id' => (string) Str::uuid(), 'type' => 'test', 'data' => ['subject' => 'Upload approved / Η μεταφόρτωση εγκρίθηκε']]);
        $approval = $user->notifications()->create(['id' => (string) Str::uuid(), 'type' => 'test', 'data' => ['subject' => 'New upload / Νέα μεταφόρτωση']]);
        $archived = $user->notifications()->create(['id' => (string) Str::uuid(), 'type' => 'test', 'data' => [], 'archived_at' => now()]);
        $foreign = $other->notifications()->create(['id' => (string) Str::uuid(), 'type' => 'test', 'data' => []]);

        $this->actingAs($user)->postJson('/api/v1/notifications/read')->assertOk();

        $this->assertNotNull($ordinary->fresh()->read_at);
        foreach ([$approval, $archived, $foreign] as $notification) {
            $this->assertNull($notification->fresh()->read_at);
        }
        $this->assertNull($ordinary->fresh()->archived_at);
    }

    public function test_email_otp_is_single_use_and_recognizes_the_configured_admin(): void
    {
        config(['chants.admin_email' => 'admin@example.test']);
        $code = null;
        Event::listen(MessageSending::class, function (MessageSending $mail) use (&$code): void {
            preg_match('/\b[0-9]{6}\b/', $mail->message->getTextBody(), $matches);
            $code = $matches[0];
            $this->assertStringContainsString('#742d36', $mail->message->getHtmlBody());
            $this->assertStringContainsString($code, $mail->message->getHtmlBody());
        });
        $email = ['email' => 'admin@example.test'];
        $this->postJson('/api/v1/otp', $email)->assertOk();
        $this->assertNotNull($code);
        $this->withCredentials()->withCookie(config('session.cookie'), session()->getId());
        $payload = $email + ['code' => $code];
        $this->postJson('/api/v1/verify', $payload)->assertOk()->assertJsonPath('admin', true);
        $this->withCookie(config('session.cookie'), session()->getId());
        $this->getJson('/api/v1/admin')->assertOk();
        $this->postJson('/api/v1/verify', $payload)->assertUnprocessable();
    }

    public function test_m4a_recordings_can_be_uploaded_with_their_original_extension(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => null]);
        $this->actingAs(User::factory()->create());
        $audio = UploadedFile::fake()->createWithContent('chant.m4a', pack('N', 24).'ftypM4A '.pack('N', 0).'M4A mp42');

        $id = $this->postJson('/api/v1/chants', ['audio' => $audio] + $this->metadata())->assertOk()->json('id');

        $this->get('/api/v1/chants/'.$id.'/download')->assertDownload('Cherubic hymn, Mode A, Thrasyvoulos Stanitsas.m4a');
    }

    public function test_download_filenames_preserve_greek_metadata_and_strip_path_separators(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => null]);
        $this->actingAs(User::factory()->create());
        $id = $this->postJson('/api/v1/chants', [
            'audio' => $this->audio(), 'title' => 'Χερουβικός/Ύμνος', 'chanter' => 'Θρασύβουλος Στανίτσας',
            'additional_modes' => ['plA'],
        ] + $this->metadata())->assertOk()->json('id');

        $response = $this->get('/api/v1/chants/'.$id.'/download?lang=el')->assertDownload();
        $this->assertStringContainsString(
            "filename*=utf-8''".rawurlencode('Χερουβικός Ύμνος, Ηχος A + plA, Θρασύβουλος Στανίτσας.wav'),
            $response->headers->get('Content-Disposition'),
        );
    }

    public function test_chanter_followers_receive_one_email_when_a_public_recording_is_approved(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => 'admin@example.test']);
        $admin = User::factory()->create(['email' => 'admin@example.test']);
        $uploader = User::factory()->create();
        $follower = User::factory()->create(['notify_email' => false]);
        $deliveries = [];
        Event::listen(MessageSending::class, function (MessageSending $mail) use (&$deliveries, $follower): void {
            if (str_starts_with($mail->message->getSubject(), 'New recording by a chanter') && $mail->message->getTo()[0]->getAddress() === $follower->email) {
                $deliveries[] = $mail->message->getTextBody();
            }
        });
        $this->postJson('/api/v1/chanter-follows', ['name' => 'ΘΡΑΣΥΒΟΥΛΟΣ ΣΤΑΝΙΤΣΑΣ', 'follow' => true])->assertUnauthorized();
        $this->actingAs($follower)->postJson('/api/v1/chanter-follows', [
            'name' => 'ΘΡΑΣΥΒΟΥΛΟΣ ΣΤΑΝΙΤΣΑΣ', 'follow' => true,
        ])->assertOk();
        $this->postJson('/api/v1/chanter-follows', ['name' => 'Second Chanter', 'follow' => true])->assertOk();
        $this->getJson('/api/v1/session')->assertJsonCount(2, 'followed_chanters');
        $payload = ['public' => true, 'chanter' => 'Θρασύβουλος Στανίτσας, Second Chanter'] + $this->metadata();
        $id = $this->actingAs($uploader)->postJson('/api/v1/chants', ['audio' => $this->audio()] + $payload)
            ->assertOk()->json('id');
        $this->assertSame([], $deliveries);

        $this->actingAs($admin)->postJson('/api/v1/admin/chants/'.$id, ['action' => 'publish'])->assertOk();
        $this->assertCount(1, $deliveries);
        $this->assertStringContainsString('/chant/'.$id, $deliveries[0]);

        $this->actingAs($follower)->postJson('/api/v1/chanter-follows', [
            'name' => 'Θρασύβουλος Στανίτσας', 'follow' => false,
        ])->assertOk();
        $this->postJson('/api/v1/chanter-follows', ['name' => 'Second Chanter', 'follow' => false])->assertOk();
        $nextId = $this->actingAs($uploader)->postJson('/api/v1/chants', ['audio' => $this->audio()] + $payload)
            ->assertOk()->json('id');
        $this->actingAs($admin)->postJson('/api/v1/admin/chants/'.$nextId, ['action' => 'publish'])->assertOk();
        $this->assertCount(1, $deliveries);
    }

    public function test_guests_can_stream_published_public_recordings(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => 'admin@example.test']);
        $admin = User::factory()->create(['email' => 'admin@example.test']);
        $owner = User::factory()->create();
        $this->actingAs($owner);
        $public = $this->postJson('/api/v1/chants', [
            'audio' => $this->audio(), 'public' => true, 'album_title' => 'Guest playback',
        ] + $this->metadata())->assertOk()->json();
        $private = $this->postJson('/api/v1/chants', [
            'audio' => $this->audio(), 'album_id' => $public['album_id'],
        ] + $this->metadata())->assertOk()->json('id');
        $this->actingAs($admin);
        foreach ([$public['id'], $private] as $id) {
            $this->postJson('/api/v1/admin/chants/'.$id, ['action' => 'publish'])->assertOk();
        }
        auth()->logout();

        $this->getJson('/api/v1/albums/'.$public['album_id'])->assertOk()->assertJsonCount(2, 'tracks');
        $this->getJson('/api/v1/chants/'.$public['id'])->assertJsonPath('playable', true)->assertJsonPath('downloadable', false);
        $this->get('/api/v1/chants/'.$public['id'].'/stream')->assertOk();
        $this->getJson('/api/v1/chants/'.$private)->assertJsonPath('playable', false);
        $this->get('/api/v1/chants/'.$private.'/stream')->assertForbidden();
    }

    public function test_private_audio_requires_publication_and_the_uploaders_approval(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => 'admin@example.test']);
        $admin = User::factory()->create(['email' => 'admin@example.test']);
        $uploader = User::factory()->create();
        $listener = User::factory()->create();
        $this->actingAs($listener)->postJson('/api/v1/follow/'.$uploader->id, ['follow' => true])->assertOk();

        $id = $this->actingAs($uploader)->postJson('/api/v1/chants', $this->metadata() + [
            'audio' => $this->audio(),
        ])->assertOk()->json('id');
        $this->getJson('/api/v1/chants')->assertJsonCount(0, 'data');
        $this->actingAs($listener)->getJson('/api/v1/chants/'.$id.'/stream')->assertNotFound();
        $this->postJson('/api/v1/admin/chants/'.$id, ['action' => 'publish'])->assertForbidden();
        $this->getJson('/api/v1/chants/'.$id)->assertNotFound();
        $this->getJson('/api/v1/featured-chanters')->assertJsonCount(0, 'chanters');
        $this->actingAs($admin)->getJson('/api/v1/session')->assertJsonFragment(['link' => '/admin?record='.$id]);
        $this->getJson('/api/v1/chants/'.$id)->assertJsonPath('chant.user_id', $uploader->id);
        $this->get('/api/v1/chants/'.$id.'/download')->assertDownload();
        $this->postJson('/api/v1/admin/chants/'.$id, ['action' => 'revise-field', 'description' => 'Admin review'])->assertOk();
        $this->postJson('/api/v1/admin/chants/'.$id, ['action' => 'publish'])->assertOk();
        $this->getJson('/api/v1/featured-chanters')->assertJsonPath('chanters', ['Thrasyvoulos Stanitsas']);
        $this->actingAs($listener)->getJson('/api/v1/chants?year=1961&mode=A')->assertJsonCount(1, 'data');
        $this->getJson('/api/v1/session')->assertJsonPath('notifications.0.data.link', '/chant/'.$id);
        $this->getJson('/api/v1/chants/'.$id.'/download')->assertForbidden();
        $this->postJson('/api/v1/chants/'.$id.'/request', [])->assertJsonPath('status', 'pending');

        $request = $this->actingAs($uploader)->getJson('/api/v1/activity')->assertOk()->json('requests.0.id');
        $this->actingAs($listener)->postJson('/api/v1/downloads/'.$request, ['approve' => true])->assertNotFound();
        $this->actingAs($uploader)->postJson('/api/v1/downloads/'.$request, ['approve' => true])->assertOk();
        $this->actingAs($listener)->get('/api/v1/chants/'.$id.'/download')->assertDownload();
    }

    public function test_admin_edits_apply_immediately_and_notify_the_uploader(): void
    {
        Storage::fake('local');
        $this->travelTo(now()->setDate(2025, 2, 3)->setTime(10, 11, 12));
        config(['chants.admin_email' => 'admin@example.test']);
        $admin = User::factory()->create(['email' => 'admin@example.test']);
        $uploader = User::factory()->create();
        $id = $this->actingAs($uploader)->postJson('/api/v1/chants', $this->metadata() + [
            'audio' => $this->audio(),
            'author' => 'Petros Lampadarios',
        ])->assertOk()->json('id');

        $this->actingAs($admin)->postJson('/api/v1/admin/chants/'.$id, ['action' => 'publish'])->assertOk();
        $sentUpdate = false;
        Event::listen(MessageSending::class, function (MessageSending $mail) use (&$sentUpdate, $uploader): void {
            if (str_starts_with($mail->message->getSubject(), 'Recording updated')) {
                $sentUpdate = true;
                $this->assertSame($uploader->email, $mail->message->getTo()[0]->getAddress());
                $this->assertStringContainsString('#742d36', $mail->message->getHtmlBody());
                $this->assertStringContainsString('Suggest changes', $mail->message->getTextBody());
                $this->assertStringContainsString('2025-02-03 12:11:12 EET', $mail->message->getTextBody());
                $this->assertStringNotContainsString('Iakovos Protopsaltes', $mail->message->getTextBody());
            }
        });
        $this->postJson('/api/v1/admin/chants/'.$id, ['action' => 'revise', 'title' => 'Revised', 'author' => 'Iakovos Protopsaltes'] + $this->metadata())->assertOk();
        $this->assertTrue($sentUpdate);
        $this->postJson('/api/v1/admin/chants/'.$id, ['action' => 'revise-field', 'recorded' => '1962'])->assertOk();
        $this->postJson('/api/v1/admin/chants/'.$id, ['action' => 'revise-field', 'public' => '0'])->assertOk();
        $this->postJson('/api/v1/admin/chants/'.$id, ['action' => 'revise-field', 'recorded' => '1962-02-30'])->assertUnprocessable();
        $this->getJson('/api/v1/chants/'.$id)->assertJsonPath('chant.title', 'Revised')
            ->assertJsonPath('chant.author', 'Iakovos Protopsaltes')->assertJsonPath('chant.recorded', '1962')
            ->assertJsonPath('chant.public', 0);
        $this->getJson('/api/v1/chants/names')->assertJsonPath('author', ['Iakovos Protopsaltes']);
        $this->assertDatabaseHas('chants', ['id' => $id, 'revision' => null]);
        $this->actingAs($uploader)->getJson('/api/v1/session')->assertJsonFragment([
            'link' => '/profile/'.$uploader->id.'?record='.$id, 'subject' => 'Recording updated / Η ηχογράφηση ενημερώθηκε',
        ]);
        $this->getJson('/api/v1/activity')->assertJsonPath('uploads.0.admin_edited_at', '2025-02-03 10:11:12');

        $this->actingAs($admin)->postJson('/api/v1/admin/users/'.$uploader->id, ['blocked' => true, 'reason' => 'Consent is missing.'])->assertOk();
        $this->actingAs($uploader->fresh())->postJson('/api/v1/chants', [])->assertForbidden();
        $this->getJson('/api/v1/session')->assertJsonFragment(['message' => 'Consent is missing.']);
    }

    public function test_bulk_approval_is_admin_only_and_leaves_proposed_edits_pending(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => 'admin@example.test']);
        $admin = User::factory()->create(['email' => 'admin@example.test']);
        $uploader = User::factory()->create();
        $endpoint = '/api/v1/admin/chants/approve-all';

        $this->actingAs($uploader)->postJson($endpoint)->assertForbidden();
        $ids = [];
        foreach (['First chant', 'Second chant', 'Chant with edits'] as $title) {
            $ids[] = $this->postJson('/api/v1/chants', ['title' => $title, 'audio' => $this->audio()] + $this->metadata())
                ->assertOk()->json('id');
        }

        DB::table('chants')->where('id', $ids[2])->update(['revision' => json_encode(['title' => 'Legacy proposal'])]);
        $this->actingAs($admin);
        $this->postJson($endpoint)->assertOk()->assertJsonPath('approved', 2);
        $this->postJson($endpoint)->assertOk()->assertJsonPath('approved', 0);
        $this->getJson('/api/v1/chants')->assertJsonCount(2, 'data')->assertJsonFragment(['id' => $ids[0], 'public' => 0]);
        $this->getJson('/api/v1/chants/'.$ids[2])->assertOk()->assertJsonPath('chant.published_at', null);
        $this->postJson('/api/v1/admin/chants/'.$ids[2], ['action' => 'apply-pending'])->assertOk();
        $this->assertDatabaseHas('chants', ['id' => $ids[2], 'title' => 'Legacy proposal', 'revision' => null, 'published_at' => null]);
    }

    public function test_an_admin_can_edit_a_display_name_without_changing_the_login_email(): void
    {
        config(['chants.admin_email' => 'admin@example.test']);
        $admin = User::factory()->create(['email' => 'admin@example.test']);
        $user = User::factory()->create();
        $endpoint = '/api/v1/admin/users/'.$user->id.'/name';
        $data = ['name' => 'New', 'surname' => 'Name', 'email' => 'different@example.test'];

        $this->actingAs($user)->postJson($endpoint, $data)->assertForbidden();
        $this->actingAs($admin)->postJson($endpoint, $data)->assertOk();
        $this->assertDatabaseHas('users', [
            'id' => $user->id, 'name' => 'New', 'surname' => 'Name', 'email' => $user->email,
        ]);
    }

    public function test_ai_autocomplete_only_returns_valid_suggestions_for_empty_fields(): void
    {
        Http::preventStrayRequests();
        config(['chants.autocomplete.key' => 'test-key']);
        Http::fake(['https://api.openai.com/v1/responses' => Http::response([
            'output' => [['content' => [['type' => 'output_text', 'text' => json_encode([
                'title' => 'Suggested title', 'author' => 'Petros Lampadarios', 'occasion' => 'vespers',
                'mode' => 'invalid', 'recorded' => '2025-02-30', 'chanter' => null,
            ])]]]],
        ])]);
        $endpoint = '/api/v1/chants/autocomplete';
        $fields = ['filename' => 'Source name.mp3', 'title' => 'Existing title'];

        $this->postJson($endpoint, $fields)->assertUnauthorized();
        $this->actingAs(User::factory()->create())->postJson($endpoint, $fields)->assertOk()
            ->assertExactJson(['suggestions' => ['author' => 'Petros Lampadarios', 'occasion' => 'vespers']]);
        Http::assertSentCount(1);
        $this->assertDatabaseCount('chants', 0);
    }

    public function test_uploaders_can_edit_their_own_metadata_without_reapproval(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => 'admin@example.test']);
        $admin = User::factory()->create(['email' => 'admin@example.test']);
        $uploader = User::factory()->create();
        $id = $this->actingAs($uploader)->postJson('/api/v1/chants', $this->metadata() + ['audio' => $this->audio()])
            ->assertOk()->json('id');
        $endpoint = '/api/v1/chants/'.$id.'/edit';

        $this->postJson($endpoint, ['title' => 'Corrected before approval'])->assertOk();
        $this->getJson('/api/v1/chants/'.$id)->assertJsonPath('downloadable', true)->assertJsonPath('chant.published_at', null);
        $this->get('/api/v1/chants/'.$id.'/stream')->assertOk();
        $this->get('/api/v1/chants/'.$id.'/download')->assertDownload();
        $this->actingAs($admin)->postJson($endpoint, ['title' => 'Admin edit'])->assertNotFound();
        $this->postJson('/api/v1/admin/chants/'.$id, ['action' => 'publish'])->assertOk();
        $this->postJson('/api/v1/admin/chants/'.$id, ['action' => 'revise-field', 'title' => 'Admin title'])->assertOk();
        $this->postJson('/api/v1/admin/chants/'.$id, ['action' => 'revise-field', 'author' => 'Admin author'])->assertOk();

        $this->actingAs($uploader)->postJson($endpoint, ['title' => 'Uploader title'])->assertOk();
        $this->getJson('/api/v1/chants/'.$id)->assertJsonPath('chant.title', 'Uploader title')->assertJsonPath('chant.author', 'Admin author');
    }

    public function test_a_recording_suggestion_notifies_the_admin_without_editing_the_recording(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => 'admin@example.test']);
        $admin = User::factory()->create(['email' => 'admin@example.test', 'notify_app' => false]);
        $uploader = User::factory()->create();
        $listener = User::factory()->create();
        $id = $this->actingAs($uploader)->postJson('/api/v1/chants', $this->metadata() + ['audio' => $this->audio()])
            ->assertOk()->json('id');
        $endpoint = '/api/v1/chants/'.$id.'/suggestion';
        $description = 'Please correct the spelling of the chanter.';
        $this->actingAs($listener)->postJson($endpoint, ['description' => $description])->assertNotFound();
        $this->actingAs($uploader)->postJson($endpoint, ['description' => $description])->assertOk();
        $this->actingAs($admin)->postJson('/api/v1/admin/chants/'.$id, ['action' => 'publish'])->assertOk();
        $this->actingAs($listener)->postJson($endpoint, ['description' => ''])->assertUnprocessable();
        $this->postJson($endpoint, ['description' => $description])->assertOk();
        $this->actingAs($admin)->getJson('/api/v1/session')->assertJsonFragment([
            'link' => '/admin?record='.$id,
            'message' => "Cherubic hymn\n\n".$description,
        ]);
        $this->assertDatabaseHas('chants', ['id' => $id, 'title' => 'Cherubic hymn', 'revision' => null]);
    }

    public function test_stars_and_likes_can_be_updated_independently(): void
    {
        $profile = User::factory()->create();
        $listener = User::factory()->create();
        $endpoint = '/api/v1/ratings/user/'.$profile->id;

        $this->actingAs($listener)->postJson($endpoint, ['liked' => true])->assertOk()
            ->assertJsonPath('rating', null)->assertJsonPath('likes', 1);
        $this->postJson($endpoint, ['stars' => 4])->assertOk()
            ->assertJsonPath('rating', 4)->assertJsonPath('likes', 1);
        $this->postJson($endpoint, ['liked' => false])->assertOk()
            ->assertJsonPath('rating', 4)->assertJsonPath('likes', 0);
        $this->postJson($endpoint, ['stars' => 0])->assertOk()
            ->assertJsonPath('rating', null)->assertJsonPath('likes', 0);
    }

    public function test_album_tracks_share_metadata_and_zip_requires_access_to_every_private_track(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => 'admin@example.test']);
        $admin = User::factory()->create(['email' => 'admin@example.test']);
        $owner = User::factory()->create();
        $listener = User::factory()->create();
        $firstTrack = ['album_title' => 'Overnight Vigil', 'occasion' => 'agrypnia', 'recorded' => '2025-12-02',
            'chanter' => 'First Chanter, Second Chanter', 'audio' => $this->audio(), 'upload_token' => str_repeat('a', 32)] + $this->metadata();
        $first = $this->actingAs($owner)->postJson('/api/v1/chants', $firstTrack)->assertOk()->json();
        $album = '/api/v1/albums/'.$first['album_id'];
        $download = $album.'/download';
        $trackDownload = '/api/v1/chants/'.$first['id'].'/download';
        $append = ['album_id' => $first['album_id'], 'title' => 'Second track', 'public' => true, 'audio' => $this->audio()] + $this->metadata();

        $this->postJson('/api/v1/chants', $firstTrack)->assertOk()->assertExactJson($first);
        $this->actingAs($listener)->getJson('/api/v1/my/albums')->assertJsonCount(0, 'albums');
        $this->getJson($album)->assertNotFound();
        $this->postJson('/api/v1/chants', $append)->assertNotFound();
        $this->actingAs($owner)->getJson('/api/v1/my/albums')
            ->assertJsonPath('albums.0.id', $first['album_id'])
            ->assertJsonPath('albums.0.occasion', 'agrypnia')
            ->assertJsonPath('albums.0.recorded', '2025-12-02');
        unset($append['occasion'], $append['recorded']);
        $second = $this->postJson('/api/v1/chants', $append)->assertOk()->json('id');
        $this->postJson('/api/v1/chants/'.$second.'/edit', ['recorded' => '2025'])->assertUnprocessable();
        $this->getJson($album)->assertJsonPath('can_add', true)->assertJsonCount(2, 'tracks');
        $this->actingAs($admin)->postJson('/api/v1/admin/chants/approve-all')->assertJsonPath('approved', 2);
        $this->getJson('/api/v1/chants/'.$second)->assertJsonPath('chant.occasion', 'agrypnia')->assertJsonPath('chant.recorded', '2025-12-02');
        $this->getJson('/api/v1/chants/names')->assertJsonFragment(['chanter' => ['First Chanter', 'Second Chanter', 'Thrasyvoulos Stanitsas']]);
        $this->get($trackDownload)->assertDownload();
        $this->actingAs($owner)->get($trackDownload)->assertDownload();
        $this->get('/api/v1/chants/'.$first['id'].'/stream')->assertOk();
        $this->actingAs($listener)->getJson($album)->assertJsonPath('can_download', false);
        $this->getJson($download)->assertForbidden();
        $this->postJson('/api/v1/chants/'.$first['id'].'/request', [])->assertOk();
        $request = $this->actingAs($owner)->getJson('/api/v1/activity')->assertOk()->json('requests.0.id');
        $this->postJson('/api/v1/downloads/'.$request, ['approve' => true])->assertOk();
        $this->actingAs($listener)->getJson($album)->assertJsonPath('can_download', true);
        $response = $this->get($download)->assertDownload('overnight-vigil.zip');
        $zip = $response->baseResponse->getFile()->getPathname();
        $archive = new \PharData($zip);
        $this->assertCount(2, $archive);
        $this->assertTrue(isset($archive['001-Cherubic hymn, Mode A, First Chanter, Second Chanter.wav']));
        $this->assertTrue(isset($archive['002-Second track, Mode A, Thrasyvoulos Stanitsas.wav']));
        unset($archive);
        \Phar::unlinkArchive($zip);

        $this->postJson('/api/v1/logout')->assertOk();
        $this->getJson('/api/v1/chants')->assertJsonCount(2, 'data');
        $this->getJson($album)->assertJsonCount(2, 'tracks')->assertJsonPath('can_download', false);
        $this->getJson('/api/v1/chants/'.$first['id'])->assertOk()->assertJsonPath('playable', false);
        $this->getJson('/api/v1/chants/'.$second)->assertOk()->assertJsonPath('playable', true)->assertJsonPath('downloadable', false);
        $this->getJson('/api/v1/chants/'.$first['id'].'/stream')->assertForbidden();
        $this->get('/api/v1/chants/'.$second.'/stream')->assertOk();
        $this->getJson($trackDownload)->assertUnauthorized();
        $this->getJson($download)->assertUnauthorized();
        $this->getJson('/api/v1/profiles/'.$owner->id)->assertUnauthorized();
        $this->get('/contact')->assertOk()->assertSee('mailto:dimitrischristodouloudev@gmail.com', false);
        $this->get('/manual')->assertOk()->assertHeader('Content-Type', 'application/pdf');
    }

    public function test_ai_quota_errors_are_reported_without_suggesting_a_retry(): void
    {
        config(['chants.autocomplete.key' => 'test-key']);
        Http::fake(['https://api.openai.com/v1/responses' => Http::response(['error' => ['code' => 'insufficient_quota']], 429)]);

        $this->actingAs(User::factory()->create())->postJson('/api/v1/chants/autocomplete', ['filename' => 'Example.mp3'])
            ->assertServiceUnavailable()->assertJsonPath('message', 'The AI account has no available quota.');
    }

    public function test_recording_date_can_be_omitted_at_upload_and_cleared_when_editing(): void
    {
        Storage::fake('local');
        $owner = User::factory()->create();
        $details = $this->metadata() + ['audio' => $this->audio()];
        unset($details['recorded']);
        $id = $this->actingAs($owner)->postJson('/api/v1/chants', $details)->assertOk()->json('id');
        $this->assertDatabaseHas('chants', ['id' => $id, 'recorded' => '']);

        $endpoint = '/api/v1/chants/'.$id.'/edit';
        $this->postJson($endpoint, ['recorded' => '2025-12-02'])->assertOk();
        $this->postJson($endpoint, ['recorded' => null])->assertOk();
        $this->assertDatabaseHas('chants', ['id' => $id, 'recorded' => '']);
    }

    public function test_search_matches_partial_words_accents_and_small_typos(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => 'admin@example.test']);
        $admin = User::factory()->create(['email' => 'admin@example.test']);
        $uploader = User::factory()->create();
        $this->actingAs($uploader);
        $id = $this->postJson('/api/v1/chants', [
            'title' => 'Ἅγιος ὁ Θεός', 'chanter' => 'Θρασύβουλος Στανίτσας', 'audio' => $this->audio(),
        ] + $this->metadata())->assertOk()->json('id');
        $this->postJson('/api/v1/chants', [
            'title' => 'Δοξαστικόν', 'chanter' => 'Παναγιώτης Νεοχωρίτης', 'audio' => $this->audio(),
        ] + $this->metadata())->assertOk();
        $this->actingAs($admin)->postJson('/api/v1/admin/chants/approve-all')->assertJsonPath('approved', 2);

        $this->getJson('/api/v1/chants?'.http_build_query(['title' => 'θεο Αγιος', 'chanter' => 'Στανιτσαζ', 'year' => 1961]))
            ->assertJsonCount(1, 'data')->assertJsonPath('data.0.id', $id);
        $this->getJson('/api/v1/chants?'.http_build_query(['title' => 'ΑΓΙΟΣ', 'occasion' => 'vespers']))
            ->assertJsonCount(0, 'data');
    }

    public function test_only_an_admin_can_set_and_clear_the_private_split_flag(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => 'admin@example.test']);
        $admin = User::factory()->create(['email' => 'admin@example.test']);
        $uploader = User::factory()->create();
        $id = $this->actingAs($uploader)->postJson('/api/v1/chants', $this->metadata() + ['audio' => $this->audio()])
            ->assertOk()->json('id');
        $endpoint = '/api/v1/admin/chants/'.$id.'/split-flag';
        $this->postJson($endpoint, ['flagged' => true])->assertForbidden();

        $this->actingAs($admin)->postJson($endpoint, ['flagged' => true])->assertJsonPath('flagged', true);
        $this->postJson('/api/v1/admin/chants/'.$id, ['action' => 'publish'])->assertOk();
        $this->getJson('/api/v1/admin')->assertJsonPath('chants.0.needs_split', 1);

        $this->actingAs($uploader)->getJson('/api/v1/chants/'.$id)->assertOk()->assertJsonMissingPath('chant.needs_split');
        $this->actingAs($admin)->postJson($endpoint, ['flagged' => false])->assertJsonPath('flagged', false);
        $this->getJson('/api/v1/admin')->assertJsonPath('chants.0.needs_split', 0);
    }

    public function test_admin_name_corrections_preserve_co_chanters_and_apply_immediately(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => 'admin@example.test']);
        $admin = User::factory()->create(['email' => 'admin@example.test']);
        $uploader = User::factory()->create();
        $this->actingAs($uploader);
        $first = $this->postJson('/api/v1/chants', [
            'chanter' => 'Ioannis, Co-chanter', 'author' => 'Composer', 'audio' => $this->audio(),
        ] + $this->metadata())->assertOk()->json('id');
        $second = $this->postJson('/api/v1/chants', [
            'chanter' => 'Ioannis II', 'author' => 'Composer', 'audio' => $this->audio(),
        ] + $this->metadata())->assertOk()->json('id');
        $chanterEndpoint = '/api/v1/admin/recording-names/chanter';
        $correction = ['name' => 'Ioannis', 'replacement' => 'Ioannis Papas'];
        $this->postJson($chanterEndpoint, $correction)->assertForbidden();
        $links = ['name' => 'Ioannis', 'image_url' => 'https://example.test/portrait.jpg', 'bio_url' => 'https://example.test/biography',
            'bio_en' => 'A chant teacher and composer.', 'bio_el' => 'Δάσκαλος ψαλτικής και μελοποιός.'];
        $this->postJson($chanterEndpoint.'/links', $links)->assertForbidden();

        $this->actingAs($admin)->postJson('/api/v1/admin/chants/approve-all')->assertJsonPath('approved', 2);
        $this->getJson('/api/v1/admin')->assertJsonFragment(['kind' => 'author', 'name' => 'Composer', 'recordings' => 2]);
        $this->postJson($chanterEndpoint.'/links', ['bio_url' => 'javascript:alert(1)'] + $links)->assertJsonValidationErrors('bio_url');
        $this->postJson($chanterEndpoint.'/links', $links)->assertOk();
        $authorLinks = '/api/v1/admin/recording-names/author/links';
        $this->postJson($authorLinks, ['name' => 'Composer', 'image_url' => null, 'bio_url' => 'https://example.test/composer'])->assertOk();
        $this->getJson('/api/v1/admin')->assertJsonFragment(['name' => 'Composer', 'bio_url' => 'https://example.test/composer']);
        $this->getJson('/api/v1/featured-chanters')
            ->assertJsonPath('links.Ioannis.image_url', $links['image_url'])
            ->assertJsonPath('links.Ioannis.bio_el', $links['bio_el'])
            ->assertJsonMissingPath('links.Ioannis.bio_url')
            ->assertJsonMissingPath('links.Composer');
        $this->postJson($chanterEndpoint, $correction)->assertJsonPath('updated', 1);
        $this->getJson('/api/v1/featured-chanters')
            ->assertJsonPath('links.Ioannis Papas.bio_en', $links['bio_en'])
            ->assertJsonMissingPath('links.Ioannis');
        $this->postJson('/api/v1/admin/recording-names/author', ['name' => 'Composer', 'replacement' => 'Correct Composer'])
            ->assertJsonPath('updated', 2);
        $this->getJson('/api/v1/chants/'.$first)->assertJsonPath('chant.chanter', 'Ioannis Papas, Co-chanter')
            ->assertJsonPath('chant.author', 'Correct Composer')
            ->assertJsonFragment(['name' => 'Ioannis Papas', 'bio_en' => $links['bio_en']])
            ->assertJsonMissingPath('people.0.bio_url');
        $this->postJson($chanterEndpoint.'/links', ['name' => 'Ioannis Papas', 'image_url' => null, 'bio_url' => null,
            'bio_en' => null, 'bio_el' => null])->assertOk();
        $this->getJson('/api/v1/featured-chanters')->assertJsonPath('links.Ioannis Papas.bio_en', null);
        $this->getJson('/api/v1/chants/'.$second)->assertJsonPath('chant.chanter', 'Ioannis II')
            ->assertJsonPath('chant.author', 'Correct Composer');
    }

    public function test_admin_splitting_creates_pending_tracks_and_keeps_the_source(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => 'admin@example.test']);
        $admin = User::factory()->create(['email' => 'admin@example.test']);
        $uploader = User::factory()->create();
        $id = $this->actingAs($uploader)->postJson('/api/v1/chants', $this->metadata() + ['audio' => $this->audio()])
            ->assertOk()->json('id');
        $endpoint = '/api/v1/admin/chants/'.$id.'/split';
        $this->getJson($endpoint)->assertForbidden();
        $this->postJson($endpoint, ['cuts' => [1]])->assertForbidden();

        $this->mock(RecordingSplitter::class, function ($splitter): void {
            $splitter->shouldReceive('duration')->andReturn(4.0);
            $splitter->shouldReceive('split')->once()->andReturnUsing(function (string $source, array $cuts, array $targets): void {
                $this->assertFileExists($source);
                $this->assertSame([1.25, 2.5], $cuts);
                $this->assertCount(3, $targets);
                foreach ($targets as $target) {
                    file_put_contents($target, 'test audio');
                }
            });
        });

        $this->actingAs($admin)->getJson($endpoint)->assertOk()->assertJsonPath('duration', 4);
        $this->postJson('/api/v1/admin/chants/'.$id.'/split-flag', ['flagged' => true])->assertOk();
        $this->postJson($endpoint, ['cuts' => [4]])->assertUnprocessable()->assertJsonValidationErrors('cuts');
        $parts = $this->postJson($endpoint, ['cuts' => [2.5, 1.25]])->assertOk()->assertJsonCount(3, 'tracks')->json();
        $this->postJson($endpoint, ['cuts' => [1.25, 2.5]])->assertOk()->assertExactJson($parts);
        $this->assertDatabaseCount('chants', 4);
        $this->assertDatabaseHas('chants', ['id' => $id, 'title' => 'Cherubic hymn', 'needs_split' => false]);
        $this->assertDatabaseHas('chants', [
            'id' => $parts['tracks'][0], 'user_id' => $uploader->id, 'title' => 'Cherubic hymn (1)', 'public' => false, 'published_at' => null,
        ]);
    }

    public function test_users_can_archive_and_restore_only_their_own_notifications(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();
        $id = (string) Str::uuid();
        $owner->notifications()->create([
            'id' => $id, 'type' => 'chant-library', 'data' => ['subject' => 'Example', 'message' => 'Update', 'link' => '/'],
        ]);
        $endpoint = '/api/v1/notifications/'.$id.'/archive';
        $this->actingAs($other)->postJson($endpoint, ['archived' => true])->assertNotFound();
        $this->getJson('/api/v1/notifications/archive')->assertJsonCount(0, 'data');
        $this->actingAs($owner)->getJson('/api/v1/session')->assertJsonPath('notifications.0.id', $id);
        $this->postJson($endpoint, ['archived' => true])->assertJsonPath('archived', true);
        $this->getJson('/api/v1/session')->assertJsonCount(0, 'notifications');
        $this->getJson('/api/v1/notifications/archive')->assertJsonPath('data.0.id', $id);
        $this->postJson($endpoint, ['archived' => false])->assertJsonPath('archived', false);
        $this->getJson('/api/v1/notifications/archive')->assertJsonCount(0, 'data');
        $this->getJson('/api/v1/session')->assertJsonPath('notifications.0.id', $id);
    }

    public function test_archiving_approved_notifications_leaves_other_notices_and_accounts_untouched(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();
        foreach ([
            [$owner, 'Upload approved / Η μεταφόρτωση εγκρίθηκε'],
            [$owner, 'Chant document approved / Το έγγραφο εγκρίθηκε'],
            [$owner, 'Download denied / Η λήψη απορρίφθηκε'],
            [$other, 'Upload approved / Η μεταφόρτωση εγκρίθηκε'],
        ] as [$recipient, $subject]) {
            $recipient->notifications()->create([
                'id' => (string) Str::uuid(), 'type' => 'chant-library',
                'data' => ['subject' => $subject, 'message' => 'Update', 'link' => '/'],
            ]);
        }

        $this->actingAs($owner)->postJson('/api/v1/notifications/archive-approved')->assertJsonPath('archived', 2);
        $this->postJson('/api/v1/notifications/archive-approved')->assertJsonPath('archived', 0);
        $this->getJson('/api/v1/session')->assertJsonCount(1, 'notifications')
            ->assertJsonPath('notifications.0.data.subject', 'Download denied / Η λήψη απορρίφθηκε');
        $this->getJson('/api/v1/notifications/archive')->assertJsonCount(2, 'data');
        $this->assertSame(2, $owner->notifications()->whereNotNull('read_at')->count());
        $this->postJson('/api/v1/notifications/archive-all')->assertJsonPath('archived', 1);
        $this->postJson('/api/v1/notifications/archive-all')->assertJsonPath('archived', 0);
        $this->getJson('/api/v1/session')->assertJsonCount(0, 'notifications');
        $this->getJson('/api/v1/notifications/archive')->assertJsonCount(3, 'data');
        $this->actingAs($other)->getJson('/api/v1/notifications/archive')->assertJsonCount(0, 'data');
    }

    public function test_album_batch_reports_once_to_both_recipients_and_supports_multiple_tags(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => 'admin@example.test']);
        $admin = User::factory()->create(['email' => 'admin@example.test']);
        $uploader = User::factory()->create();
        $listener = User::factory()->create();
        $uploader->refresh();
        $batch = str_repeat('a', 32);
        $track = $this->actingAs($uploader)->postJson('/api/v1/chants', [
            'album_title' => 'Overnight Vigil', 'occasion' => 'agrypnia', 'additional_occasions' => ['vespers'],
            'mode' => 'A', 'additional_modes' => ['plB', 'octoechos'], 'needs_split' => true,
            'album_upload_batch' => $batch, 'audio' => $this->audio(),
            'description' => "Vespers at the vigil.\nFirst chant of the service.",
        ] + $this->metadata())->assertOk()->json();
        $album = '/api/v1/albums/'.$track['album_id'];
        $complete = $album.'/upload-complete';
        $payload = ['batch' => $batch, 'expected' => 2];

        $this->assertSame(0, $admin->notifications()->count());
        $this->assertSame(0, $uploader->notifications()->count());
        $this->actingAs($listener)->postJson($complete, $payload)->assertNotFound();
        $this->actingAs($uploader)->postJson($complete, $payload)->assertJsonPath('uploaded', 1);
        $this->postJson($complete, $payload)->assertOk();
        foreach ([$admin, $uploader] as $recipient) {
            $this->assertSame(1, $recipient->notifications()->count());
            $this->assertStringContainsString('1/2 tracks uploaded', $recipient->notifications()->first()->data['message']);
        }

        $standalone = $this->postJson('/api/v1/chants', ['audio' => $this->audio()] + $this->metadata())->assertOk()->json('id');
        $this->getJson($album)->assertJsonPath('tracks.0.needs_split', 1)
            ->assertJsonPath('tracks.0.description', "Vespers at the vigil.\nFirst chant of the service.");
        $this->assertDatabaseHas('chants', ['id' => $standalone, 'description' => null]);
        $this->postJson('/api/v1/admin/albums/'.$track['album_id'].'/approve')->assertForbidden();
        $this->actingAs($admin)->postJson('/api/v1/admin/albums/'.$track['album_id'].'/approve')->assertJsonPath('approved', 1);
        $this->assertDatabaseHas('chants', ['id' => $standalone, 'published_at' => null]);
        $this->getJson('/api/v1/chants?occasion=agrypnia&mode=plB')->assertJsonPath('data.0.id', $track['id']);
        $this->getJson('/api/v1/chants?occasion=vespers&mode=octoechos')->assertJsonPath('data.0.id', $track['id']);
        $this->actingAs($listener)->postJson('/api/v1/chants/'.$track['id'].'/split-flag', ['flagged' => true])->assertForbidden();
        $this->actingAs($uploader)->postJson('/api/v1/chants/'.$track['id'].'/edit', ['additional_modes' => []])->assertOk();
        $this->getJson('/api/v1/chants?mode=plB')->assertJsonCount(0, 'data');
        $detail = '/api/v1/chants/'.$track['id'];
        $this->getJson($detail)->assertJsonPath('chant.description', "Vespers at the vigil.\nFirst chant of the service.");
        $this->postJson($detail.'/edit', ['description' => str_repeat('a', 2001)])->assertJsonValidationErrors('description');
        $this->postJson($detail.'/edit', ['description' => ''])->assertOk();
        $this->getJson($detail)->assertJsonPath('chant.description', null);
        $this->actingAs($admin)->postJson('/api/v1/admin/chants/'.$track['id'], [
            'action' => 'revise-field', 'description' => 'Restored description',
        ])->assertOk();
        $this->getJson($detail)->assertJsonPath('chant.description', 'Restored description');
    }

    public function test_deleted_recording_keeps_audio_and_needs_fresh_admin_otp_to_restore(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => 'admin@example.test']);
        $admin = User::factory()->create(['email' => 'admin@example.test']);
        $uploader = User::factory()->create();
        $listener = User::factory()->create();
        $id = $this->actingAs($uploader)->postJson('/api/v1/chants', [
            'title' => 'Εσπερινός Κυριακής', 'public' => false, 'audio' => $this->audio('first.wav', 2600),
        ] + $this->metadata())->assertOk()->json('id');
        $path = DB::table('chants')->where('id', $id)->value('audio');
        $document = $this->postJson('/api/v1/documents', [
            'document_title' => 'Κείμενο Κυριακής',
            'document' => UploadedFile::fake()->createWithContent('chant.txt', 'Chant text'),
        ])->assertOk()->json('id');
        $documentPath = DB::table('chant_documents')->where('id', $document)->value('file');
        $documentUrl = '/api/v1/documents/'.$document;
        $archiveUrl = '/api/v1/admin/deleted/documents/'.$document;
        $this->get($documentUrl.'/preview')->assertOk()->assertHeader('Content-Type', 'text/plain; charset=UTF-8')
            ->assertHeader('X-Content-Type-Options', 'nosniff');
        $this->actingAs($admin)->postJson($documentUrl.'/link', ['chant_id' => $id])->assertOk();
        $this->postJson('/api/v1/admin/chants/'.$id, ['action' => 'publish'])->assertOk();
        $this->actingAs($listener)->get($documentUrl.'/preview')->assertNotFound();
        $this->postJson($documentUrl.'/delete')->assertNotFound();
        $this->actingAs($uploader)->postJson($documentUrl.'/delete')->assertOk();
        Storage::assertExists($documentPath);
        $this->get($documentUrl.'/preview')->assertNotFound();
        $this->actingAs($listener)->postJson('/api/v1/chants/'.$id.'/delete')->assertNotFound();
        $this->getJson('/api/v1/admin/deleted')->assertForbidden();

        $this->actingAs($uploader)->postJson('/api/v1/chants/'.$id.'/delete')->assertOk();
        Storage::assertExists($path);
        $this->getJson('/api/v1/chants')->assertJsonCount(0, 'data');
        $this->getJson('/api/v1/chants/'.$id.'/stream')->assertNotFound();
        $this->getJson('/api/v1/activity')->assertJsonPath('deleted.0.id', $id);
        $this->actingAs($listener)->postJson('/api/v1/chants/'.$id.'/restore-request')->assertNotFound();
        $this->actingAs($uploader)->postJson('/api/v1/chants/'.$id.'/restore-request')->assertOk();
        $this->postJson('/api/v1/chants/'.$id.'/restore-request')->assertOk();

        $this->actingAs($listener);
        $audioOffer = $this->postJson('/api/v1/chants', [
            'audio' => $this->audio('renamed.wav', 2600),
        ] + $this->metadata())->assertUnprocessable()
            ->assertJsonPath('errors.audio.0', 'This audio file is in the deleted archive.')->json('restore_path');
        $documentOffer = $this->postJson('/api/v1/documents', [
            'document_title' => 'Duplicate title',
            'document' => UploadedFile::fake()->createWithContent('renamed.txt', 'Chant text'),
        ])->assertUnprocessable()->assertJsonPath('errors.document.0', 'This document file is in the deleted archive.')->json('restore_path');
        $this->assertDatabaseCount('duplicate_restore_requests', 0);
        $this->actingAs($uploader)->postJson('/api/v1'.$documentOffer)->assertForbidden();
        $this->actingAs($listener)->postJson('/api/v1'.$audioOffer)->assertOk()->assertJsonPath('available', false);
        $this->postJson('/api/v1'.$documentOffer)->assertOk()->assertJsonPath('available', false);
        $this->postJson('/api/v1'.$documentOffer)->assertOk()->assertJsonPath('available', false);
        $this->assertDatabaseCount('duplicate_restore_requests', 2);

        $this->actingAs($admin)->getJson('/api/v1/admin/deleted')->assertStatus(423);
        $this->postJson('/api/v1/admin/deleted/'.$id.'/restore')->assertStatus(423);
        $this->postJson($archiveUrl.'/restore')->assertStatus(423);
        $this->get($archiveUrl.'/preview')->assertStatus(423);
        $code = null;
        Event::listen(MessageSending::class, function (MessageSending $mail) use (&$code): void {
            if (str_contains($mail->message->getSubject(), 'verification')) {
                preg_match('/\b[0-9]{6}\b/', $mail->message->getTextBody(), $matches);
                $code = $matches[0];
            }
        });
        $this->postJson('/api/v1/admin/deleted/otp')->assertOk();
        $this->assertNotNull($code);
        $this->withCredentials()->withCookie(config('session.cookie'), session()->getId());
        $this->postJson('/api/v1/admin/deleted/verify', ['code' => $code])->assertOk();
        $this->withCookie(config('session.cookie'), session()->getId());
        $this->getJson('/api/v1/admin/deleted?search='.urlencode('κυριακ'))->assertJsonPath('recordings.0.id', $id)
            ->assertJsonPath('documents.0.id', $document)
            ->assertJsonPath('recordings.0.duplicate_restore_count', 1)
            ->assertJsonPath('documents.0.duplicate_restore_count', 1);
        $this->get($archiveUrl.'/preview')->assertOk();
        $this->postJson($archiveUrl.'/restore')->assertOk();
        $this->getJson('/api/v1/admin/deleted')->assertJsonCount(0, 'documents');
        $this->getJson('/api/v1/documents')->assertJsonCount(0, 'data.0.tracks')
            ->assertJsonStructure(['data' => [['published_at']]]);
        $this->getJson('/api/v1/admin/deleted?search=unrelated')->assertJsonCount(0, 'recordings');
        $this->postJson('/api/v1/admin/deleted/'.$id.'/restore')->assertOk();
        $this->getJson('/api/v1/documents')->assertJsonPath('data.0.tracks.0.id', $id);
        $this->assertDatabaseCount('duplicate_restore_requests', 0);
        $this->actingAs($listener)->getJson('/api/v1/session')
            ->assertJsonFragment(['link' => '/chant/'.$id])
            ->assertJsonFragment(['link' => '/documents?document_id='.$document]);
        $this->postJson('/api/v1'.$audioOffer)->assertOk()->assertJsonPath('available', true);
        auth()->logout();
        $this->getJson('/api/v1/documents?document_id='.$document)->assertJsonPath('data.0.id', $document);
        $this->get($documentUrl.'/preview')->assertOk();
        $this->getJson('/api/v1/chants/'.$id.'/stream')->assertOk();
        Storage::assertExists($path);
    }

    private function metadata(): array
    {
        return ['title' => 'Cherubic hymn', 'chanter' => 'Thrasyvoulos Stanitsas', 'mode' => 'A', 'occasion' => 'liturgy', 'recorded' => '1961', 'public' => false];
    }

    public function test_identical_audio_is_rejected_under_a_different_name_and_existing_audio_can_be_indexed(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => null]);
        $uploader = User::factory()->create();
        $other = User::factory()->create();
        $first = $this->actingAs($uploader)->postJson('/api/v1/chants', [
            'audio' => $this->audio('original.wav', 123), 'upload_token' => str_repeat('x', 32),
        ] + $this->metadata())->assertOk()->json();
        $this->postJson('/api/v1/chants', [
            'audio' => $this->audio('retry.wav', 123), 'upload_token' => str_repeat('x', 32),
        ] + $this->metadata())->assertOk()->assertExactJson($first);
        DB::table('chants')->where('id', $first['id'])->update(['audio_sha256' => null]);
        $this->artisan('chants:index-audio')->assertSuccessful();
        $this->actingAs($other)->postJson('/api/v1/chants', [
            'audio' => $this->audio('renamed.wav', 123), 'album_title' => 'Duplicate album',
            'upload_token' => str_repeat('y', 32),
        ] + $this->metadata())->assertUnprocessable()->assertJsonPath('errors.audio.0', 'This audio file has already been uploaded.');
        $this->assertDatabaseCount('chant_albums', 0);
        $this->assertCount(1, Storage::allFiles('chants'));

        $this->postJson('/api/v1/chants', ['audio' => $this->audio('original.wav', 124)] + $this->metadata())->assertOk();
        $this->assertDatabaseCount('chants', 2);
    }

    public function test_chant_documents_can_be_uploaded_independently_and_linked_to_a_search_result(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => 'admin@example.test']);
        $admin = User::factory()->create(['email' => 'admin@example.test']);
        $owner = User::factory()->create();
        $listener = User::factory()->create();
        $this->get('/documents')->assertOk();
        $this->getJson('/api/v1/documents')->assertJsonCount(0, 'data');
        $this->getJson('/api/v1/documents?mine=1')->assertUnauthorized();

        $this->actingAs($owner);
        $track = $this->postJson('/api/v1/chants', ['audio' => $this->audio()] + $this->metadata())->assertOk()->json('id');
        $this->getJson('/api/v1/documents/tracks?query=Cherubic')->assertJsonPath('0.id', $track);
        $document = $this->post('/api/v1/documents', [
            'document' => UploadedFile::fake()->createWithContent('chant.txt', 'Original hymn text'),
            'document_title' => 'A Cherubic Hymn',
            'document_author' => 'Composer',
            'document_year' => '1820',
            'document_modes' => ['A', 'plA'],
            'document_occasions' => ['liturgy', 'agrypnia'],
            'document_chanted_by' => 'First Chanter, Second Chanter',
            'document_text' => 'Hymn lyrics',
        ])->assertOk()->json('id');
        $this->getJson('/api/v1/documents?mine=1')->assertJsonPath('data.0.id', $document)
            ->assertJsonPath('data.0.published_at', null)->assertJsonCount(0, 'data.0.tracks');
        $this->postJson('/api/v1/documents/'.$document.'/edit', [
            'document_title' => 'A Cherubic Hymn', 'document_modes' => ['A', 'plA'],
            'document_occasions' => ['liturgy', 'agrypnia'], 'document_year' => '1820',
            'document_chanted_by' => 'First Chanter, Second Chanter', 'document_text' => 'Edited hymn lyrics',
            'document_author' => 'Composer', 'chant_id' => $track,
        ])->assertOk();
        $this->postJson('/api/v1/documents/'.$document.'/link', ['chant_id' => $track])->assertOk();
        $this->getJson('/api/v1/documents?public_only=1&sort=recent')->assertJsonCount(0, 'data');
        $this->getJson('/api/v1/documents?chant_id='.$track)->assertJsonCount(1, 'data.0.tracks')
            ->assertJsonPath('data.0.tracks.0.id', $track)
            ->assertJsonPath('data.0.modes', ['A', 'plA'])
            ->assertJsonPath('data.0.occasions', ['liturgy', 'agrypnia'])
            ->assertJsonPath('data.0.writing_year', 1820)
            ->assertJsonPath('data.0.text', 'Edited hymn lyrics');

        $download = '/api/v1/documents/'.$document.'/download';
        $options = '/api/v1/chants/'.$track.'/download-options';
        $bundle = '/api/v1/chants/'.$track.'/download?with_documents=1';
        $this->actingAs($listener)->getJson('/api/v1/documents/tracks?query=Cherubic')->assertExactJson([]);
        $this->getJson($options)->assertNotFound();
        $this->get($download)->assertNotFound();
        $this->postJson('/api/v1/documents/'.$document.'/link', ['chant_id' => $track])->assertNotFound();
        $this->postJson('/api/v1/documents/'.$document.'/edit', ['document_title' => 'Changed'])->assertNotFound();
        $this->postJson('/api/v1/admin/documents/'.$document.'/approve')->assertForbidden();
        $this->actingAs($admin)->postJson('/api/v1/admin/documents/'.$document.'/approve')->assertOk();
        $this->get($download)->assertDownload('A Cherubic Hymn, Mode A + plA, Composer.txt');
        $this->postJson('/api/v1/admin/chants/'.$track, ['action' => 'publish'])->assertOk();

        $this->actingAs($listener)->getJson('/api/v1/documents')->assertJsonCount(0, 'data');
        $this->get($download)->assertNotFound();
        DB::table('download_requests')->insert(['target_id' => $track, 'user_id' => $listener->id, 'status' => 'approved']);
        $this->getJson('/api/v1/documents')->assertJsonPath('data.0.tracks.0.id', $track);
        $this->getJson('/api/v1/documents?mine=1')->assertJsonCount(0, 'data');
        $this->get($download)->assertDownload('A Cherubic Hymn, Mode A + plA, Composer.txt');
        $this->getJson($options)->assertJsonPath('documents.0.id', $document);
        $response = $this->get($bundle)->assertDownload('Cherubic hymn, Mode A, Thrasyvoulos Stanitsas.zip');
        $zip = $response->baseResponse->getFile()->getPathname();
        $archive = new \PharData($zip);
        $this->assertTrue(isset($archive['Cherubic hymn, Mode A, Thrasyvoulos Stanitsas.wav']));
        $this->assertTrue(isset($archive['documents/001-A Cherubic Hymn, Mode A + plA, Composer.txt']));
        $this->getJson('/api/v1/documents?sort=downloads')->assertJsonPath('data.0.downloads', 3);
        $this->getJson('/api/v1/documents?public_only=1&sort=downloads')->assertJsonCount(0, 'data');
        unset($archive);
        \Phar::unlinkArchive($zip);
    }

    public function test_attached_documents_are_optional_and_duplicate_content_leaves_no_partial_audio_upload(): void
    {
        Storage::fake('local');
        config(['chants.admin_email' => null]);
        $owner = User::factory()->create();
        $this->actingAs($owner);
        $this->post('/api/v1/chants', ['audio' => $this->audio(), 'document' => null] + $this->metadata())->assertOk();
        $upload = [
            'audio' => $this->audio(),
            'document' => UploadedFile::fake()->createWithContent('chant.txt', 'Duplicate check'),
            'upload_token' => str_repeat('z', 32),
        ] + $this->metadata();
        $track = $this->post('/api/v1/chants', $upload)->assertOk()->json('id');
        $this->post('/api/v1/chants', $upload)->assertOk()->assertJsonPath('id', $track);
        $this->getJson('/api/v1/documents')->assertJsonPath('data.0.title', 'Cherubic hymn')
            ->assertJsonPath('data.0.tracks.0.id', $track);
        $this->postJson('/api/v1/chants', [
            'audio' => $this->audio(),
            'document' => UploadedFile::fake()->createWithContent('renamed.txt', 'Duplicate check'),
        ] + $this->metadata())->assertUnprocessable()->assertJsonPath('errors.document.0', 'This document file has already been uploaded.');
        $this->postJson('/api/v1/documents', [
            'document' => UploadedFile::fake()->createWithContent('another-name.txt', 'Duplicate check'),
            'document_title' => 'Duplicate',
        ])->assertUnprocessable()->assertJsonPath('errors.document.0', 'This document file has already been uploaded.');
        $this->assertDatabaseCount('chants', 2);
        $this->assertDatabaseCount('chant_documents', 1);
        $this->assertCount(2, Storage::allFiles('chants'));
        $this->assertCount(1, Storage::allFiles('chant-documents'));
    }

    private function audio(string $name = 'chant.wav', ?int $sample = null): UploadedFile
    {
        static $sequence = 0;
        $bytes = 'RIFF'.pack('V', 38).'WAVEfmt '.pack('VvvVVvv', 16, 1, 1, 8000, 16000, 2, 16).'data'.pack('Vv', 2, $sample ?? ++$sequence);

        return UploadedFile::fake()->createWithContent($name, $bytes);
    }
}
