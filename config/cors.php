<?php

$previewOrigin = env('APP_ENV') === 'local' ? env('EXPO_WEB_ORIGIN') : null;

return [
    'expo_preview_origin' => $previewOrigin,
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => $previewOrigin ? [$previewOrigin] : ['*'],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => (bool) $previewOrigin,
];
