<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Laravel Locations</title>
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
@vite([
  'resources/css/main.css',
  'resources/ts/app.ts',
])
@includeIsolated('snippets.google-maps-loader')
</head>
<body>
<div id="app"></div>
</body>
</html>
