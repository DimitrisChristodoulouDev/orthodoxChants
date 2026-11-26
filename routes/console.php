<?php

use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('chants:index-audio', function () {
    $indexed = $duplicates = $unreadable = 0;
    $recordings = DB::table('chants')->whereNull('audio_sha256')->select('id', 'audio')->lazyById();
    foreach ($recordings as $recording) {
        $stream = Storage::readStream($recording->audio);
        if (! is_resource($stream)) {
            $this->warn('Could not read audio for recording '.$recording->id);
            $unreadable++;

            continue;
        }

        try {
            $hash = hash_init('sha256');
            $bytes = hash_update_stream($hash, $stream);
        } finally {
            fclose($stream);
        }
        if ($bytes === 0) {
            $this->warn('Empty audio for recording '.$recording->id);
            $unreadable++;

            continue;
        }

        try {
            $indexed += DB::table('chants')->where('id', $recording->id)->whereNull('audio_sha256')
                ->update(['audio_sha256' => hash_final($hash)]);
        } catch (UniqueConstraintViolationException) {
            $duplicates++;
        }
    }

    $this->info("Indexed {$indexed} recordings. Found {$duplicates} existing duplicates and {$unreadable} unreadable files.");

    return $unreadable > 0 ? 1 : 0;
})->purpose('Index existing recording audio for duplicate upload detection');
