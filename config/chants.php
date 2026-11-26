<?php

return [
    'admin_email' => env('CHANT_ADMIN_EMAIL'),
    'autocomplete' => [
        'key' => env('OPENAI_API_KEY'),
        'model' => env('CHANT_AUTOCOMPLETE_MODEL', 'gpt-4.1-mini'),
    ],
    'audio_splitter' => [
        'ffmpeg' => env('CHANT_FFMPEG_BIN'),
        'ffprobe' => env('CHANT_FFPROBE_BIN'),
    ],
    'modes' => ['A', 'B', 'C', 'D', 'plA', 'plB', 'Varys', 'plD', 'octoechos'],
    'occasions' => ['vespers', 'liturgy', 'orthros', 'agrypnia', 'concert', 'other'],
];
