<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Orthodox Chants</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/css/materialize.min.css">
    <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons">
    <link rel="stylesheet" href="{{ asset('chants.css') }}?v={{ hash_file('sha256', public_path('chants.css')) }}">
    <script defer src="{{ asset('chants.js') }}?v={{ hash_file('sha256', public_path('chants.js')) }}"></script>
</head>
<body>
<header class="top">
    <div id="request-progress" class="request-progress" role="progressbar" aria-label="Loading" hidden></div>
    <div class="shell top-inner">
        <a class="brand" href="/" data-nav><span class="seal" aria-hidden="true">✚</span><span data-text="brand">Orthodox Chants</span></a>
        <div class="links" id="links"></div>
    </div>
    <div class="shell player" id="player" hidden>
        <span id="playing"></span><audio id="audio" controls preload="metadata"></audio>
        <button class="quiet" id="stop" aria-label="Close player">×</button>
    </div>
</header>
<main id="main" class="shell" aria-live="polite"></main>
<footer class="shell footer">
    <div class="footer-brand"><strong data-text="brand">Orthodox Chants</strong><span data-text="archive">Greek Orthodox audio library</span></div>
    <div class="footer-credit"><span><span data-text="Made by">Made by</span> Dimitris DEV.</span>
        <a href="mailto:dimitrischristodouloudev@gmail.com">dimitrischristodouloudev@gmail.com</a>
        <a href="{{ route('manual') }}" hreflang="en" target="_blank" rel="noopener" data-text="User manual (PDF)">User manual (PDF)</a></div>
</footer>
<div id="shortcuts"></div>
<button type="button" id="back-to-top" class="back-to-top quiet" data-action="back-to-top" aria-label="Back to top" title="Back to top" hidden><span class="material-icons button-icon" aria-hidden="true">arrow_upward</span></button>
<dialog id="dialog"><button class="quiet close" aria-label="Close">×</button><div id="dialog-body"></div></dialog>
<div id="toast" role="status" hidden></div>
<aside id="site-update" class="site-update panel" hidden>
    <span role="status" data-text="Site update available">Site update available</span>
    <button type="button" class="button" data-action="reload" data-text="Reload">Reload</button>
</aside>
</body>
</html>
