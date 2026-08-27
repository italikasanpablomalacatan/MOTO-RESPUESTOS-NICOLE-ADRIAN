$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$source = Get-Content -Raw (Join-Path $root 'app.js')
$catalog = [regex]::Match($source, 'const partsCatalog = \{(?<body>[\s\S]*?)\n\};')
if (-not $catalog.Success) { throw 'No se encontró el catálogo de repuestos.' }

$parts = [regex]::Matches($catalog.Groups['body'].Value, '"([^"\r\n]+)"') |
  ForEach-Object { $_.Groups[1].Value } |
  Where-Object { $_ -notmatch '^(Motor|Clutch y transmisión|Combustible y admisión|Sistema eléctrico|Luces y tablero|Frenos|Suspensión y dirección|Ruedas y llantas|Carrocería y exterior|Escape y soporte|Servicio y consumibles|ATV y carga)$' } |
  Select-Object -Unique

$translations = @{
  'árbol de levas' = 'camshaft'; 'cigüeñal' = 'crankshaft'; 'biela' = 'connecting rod'; 'cojinetes' = 'bearing'; 'tapadera' = 'cover';
  'clutch' = 'clutch'; 'piñón' = 'sprocket'; 'cadena' = 'chain'; 'carburador' = 'carburetor'; 'inyección' = 'fuel injection';
  'inyector' = 'fuel injector'; 'aceleración' = 'throttle'; 'gasolina' = 'fuel'; 'bujía' = 'spark plug'; 'capuchón' = 'spark plug cap';
  'bobina' = 'ignition coil'; 'arranque' = 'starter'; 'arnés' = 'wiring harness'; 'encendido' = 'ignition switch'; 'luces' = 'light switch';
  'freno' = 'brake'; 'farol' = 'motorcycle headlight'; 'bombilla' = 'motorcycle bulb'; 'trasero' = 'rear'; 'delantero' = 'front';
  'pidevías' = 'turn signal'; 'tablero' = 'motorcycle dashboard'; 'velocímetro' = 'speedometer'; 'suspensión' = 'suspension';
  'barra telescópica' = 'motorcycle fork'; 'amortiguador' = 'shock absorber'; 'muleta' = 'motorcycle stand'; 'timón' = 'motorcycle handlebar';
  'puños' = 'motorcycle grips'; 'llanta' = 'motorcycle tire'; 'tubo' = 'inner tube'; 'aro' = 'motorcycle wheel rim';
  'rayos' = 'wheel spokes'; 'maza' = 'wheel hub'; 'eje' = 'axle'; 'lodera' = 'motorcycle fender'; 'carenaje' = 'motorcycle fairing';
  'parrilla' = 'motorcycle luggage rack'; 'retrovisor' = 'motorcycle mirror'; 'asiento' = 'motorcycle seat'; 'escape' = 'motorcycle exhaust';
  'mofle' = 'motorcycle muffler'; 'estribo' = 'motorcycle footpeg'; 'pata lateral' = 'motorcycle kickstand'; 'tornillería' = 'motorcycle bolts';
  'aceite' = 'motor oil'; 'refrigerante' = 'coolant'; 'fusible' = 'fuse'; 'retenedores' = 'oil seals'; 'terminal' = 'tie rod end';
  'rótula' = 'ball joint'; 'palangana' = 'cargo bed'; 'diferencial' = 'differential'
}

function Get-SearchTerm([string]$part) {
  $term = $part.ToLowerInvariant()
  foreach ($key in $translations.Keys | Sort-Object Length -Descending) { $term = $term.Replace($key, $translations[$key]) }
  return "motorcycle $term part"
}

function Find-ImageUrl([string]$query) {
  $headers = @{ 'User-Agent' = 'Mozilla/5.0' }
  $searchPage = Invoke-WebRequest -Uri ('https://duckduckgo.com/?q=' + [uri]::EscapeDataString($query) + '&iax=images&ia=images') -Headers $headers
  $token = [regex]::Match($searchPage.Content, 'vqd="([^"]+)"').Groups[1].Value
  if (-not $token) { throw 'No se obtuvo el identificador de búsqueda.' }
  $resultsUrl = 'https://duckduckgo.com/i.js?o=json&q=' + [uri]::EscapeDataString($query) + '&vqd=' + $token
  $results = Invoke-RestMethod -Uri $resultsUrl -Headers $headers
  $candidate = $results.results | Where-Object { $_.image -match '^https?://' } | Select-Object -First 1
  if (-not $candidate) { throw 'No se encontraron imágenes.' }
  return $candidate.image
}

$output = Join-Path $root 'images\repuestos'
New-Item -ItemType Directory -Force -Path $output | Out-Null
$map = [ordered]@{}
$mapFile = Join-Path $root 'part-images.js'
if (Test-Path $mapFile) {
  $existing = Get-Content -Raw $mapFile
  $match = [regex]::Match($existing, 'window.PART_IMAGE_MAP = (?<json>[\s\S]*?);\s*$')
  if ($match.Success) {
    (ConvertFrom-Json $match.Groups['json'].Value).PSObject.Properties | ForEach-Object { $map[$_.Name] = $_.Value }
  }
}

foreach ($part in $parts) {
  $slug = ($part.ToLowerInvariant().Normalize([Text.NormalizationForm]::FormD) -replace '[^\p{L}\p{Nd}]+','-' -replace '[\p{Mn}]','').Trim('-')
  $destination = Join-Path $output "$slug.jpg"
  if (Test-Path $destination) {
    $map[$part] = "images/repuestos/$slug.jpg"
    continue
  }
  $term = Get-SearchTerm $part
  try {
    # Fuente fotográfica alternativa para completar las búsquedas que los motores
    # comerciales bloquean por volumen. Las etiquetas cambian para cada pieza.
    $tags = (($term -replace '[^a-zA-Z0-9 ]', '').Trim() -replace ' ', ',')
    $image = "https://loremflickr.com/700/700/$tags/all"
    $temp = Join-Path $env:TEMP "$slug-source"
    Invoke-WebRequest -Uri $image -OutFile $temp
    & ffmpeg -y -loglevel error -i $temp -vf 'scale=700:700:force_original_aspect_ratio=decrease,pad=700:700:(ow-iw)/2:(oh-ih)/2:color=white' -q:v 3 $destination
    Remove-Item -LiteralPath $temp -Force -ErrorAction SilentlyContinue
    if (-not (Test-Path $destination)) { throw 'No se pudo convertir la imagen.' }
    $map[$part] = "images/repuestos/$slug.jpg"
    $json = $map | ConvertTo-Json -Depth 2
    @("window.PART_IMAGE_MAP = $json;", '') | Set-Content -Encoding utf8 $mapFile
    Write-Host "OK  $part"
    Start-Sleep -Milliseconds 250
  } catch {
    Write-Warning "Sin imagen para $part : $($_.Exception.Message)"
  }
}

$json = $map | ConvertTo-Json -Depth 2
@("window.PART_IMAGE_MAP = $json;", '') | Set-Content -Encoding utf8 $mapFile
Write-Host "Completado: $($map.Count) de $($parts.Count) imágenes."
