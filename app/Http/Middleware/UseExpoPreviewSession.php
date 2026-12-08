<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class UseExpoPreviewSession
{
    public function handle(Request $request, Closure $next): Response
    {
        $origin = config('cors.expo_preview_origin');

        if (! $origin || ! $request->is('api/v1/*') || $request->headers->get('Origin') !== $origin) {
            return $next($request);
        }

        $cookie = config('session.cookie');
        config(['session.cookie' => $cookie.'_expo_preview']);

        try {
            return $next($request);
        } finally {
            config(['session.cookie' => $cookie]);
        }
    }
}
