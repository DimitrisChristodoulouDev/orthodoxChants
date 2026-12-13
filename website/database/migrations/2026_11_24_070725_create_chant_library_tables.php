<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->string('surname')->nullable();
            $table->unsignedSmallInteger('age')->nullable();
            $table->text('experience')->nullable();
            $table->string('avatar')->nullable();
            $table->boolean('upload_blocked')->default(false);
            $table->boolean('notify_email')->default(true);
            $table->boolean('notify_app')->default(true);
        });
        Schema::create('chants', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('title');
            $table->string('occasion');
            $table->string('mode');
            $table->string('chanter');
            $table->string('recorded', 10);
            $table->boolean('public');
            $table->string('audio');
            $table->string('filename');
            $table->timestamp('published_at')->nullable()->index();
            $table->text('revision')->nullable();
            $table->unsignedInteger('downloads')->default(0);
            $table->timestamps();
        });
        foreach (['follows', 'ratings', 'download_requests'] as $name) {
            Schema::create($name, function (Blueprint $table): void {
                $table->id();
                $table->foreignId('user_id')->constrained()->cascadeOnDelete();
                $table->unsignedBigInteger('target_id');
                $table->string('kind')->default('');
                $table->unsignedTinyInteger('stars')->default(0);
                $table->boolean('liked')->default(false);
                $table->string('status')->default('pending');
                $table->unique(['user_id', 'kind', 'target_id']);
            });
        }
        Schema::create('notifications', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->string('type');
            $table->morphs('notifiable');
            $table->text('data');
            $table->timestamp('read_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['notifications', 'download_requests', 'ratings', 'follows', 'chants'] as $name) {
            Schema::dropIfExists($name);
        }
        Schema::table('users', fn (Blueprint $table) => $table->dropColumn([
            'surname', 'age', 'experience', 'avatar', 'upload_blocked', 'notify_email', 'notify_app',
        ]));
    }
};
