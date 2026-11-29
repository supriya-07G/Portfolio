$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$dir = Join-Path $PSScriptRoot 'public\backgrounds'
New-Item -ItemType Directory -Force $dir | Out-Null
$assets = @{
 'day.mp4'='https://d8j0ntlcm91z4.cloudfront.net/user_3BUYYUfGzYrmh1NFx4V8w9qiAMb/hf_20261128_120948_8009736d-a983-4a8b-b61b-047b5e70f2f5.mp4';
 'night.mp4'='https://d8j0ntlcm91z4.cloudfront.net/user_3BUYYUfGzYrmh1NFx4V8w9qiAMb/hf_20261128_121040_1e8da0b0-6343-45b8-80c4-f2edc0d6621d.mp4';
 'day.webp'='https://d8j0ntlcm91z4.cloudfront.net/user_3BUYYUfGzYrmh1NFx4V8w9qiAMb/hf_20261128_120807_eeb46047-dad8-4c9a-b5de-7935b7c20386.webp';
 'night.webp'='https://d8j0ntlcm91z4.cloudfront.net/user_3BUYYUfGzYrmh1NFx4V8w9qiAMb/hf_20261128_120937_abb25824-903d-4079-9106-a766173a4d70.webp'
}
foreach ($name in $assets.Keys) {
 $target = Join-Path $dir $name
 if ((Test-Path $target) -and (Get-Item $target).Length -gt 0) { Write-Host "Keeping $name"; continue }
 $local = Join-Path $PSScriptRoot $name
 if (Test-Path $local) { Copy-Item $local $target; continue }
 try { Invoke-WebRequest -Uri $assets[$name] -OutFile "$target.part"; Move-Item "$target.part" $target -Force }
 catch { Remove-Item "$target.part" -ErrorAction SilentlyContinue; Write-Warning "Could not download $name. Copy your local file to $target. For WebP, use FFmpeg if installed." }
}
foreach ($mode in @('day','night')) {
 $poster=Join-Path $dir "$mode.webp"; $video=Join-Path $dir "$mode.mp4"
 if (!(Test-Path $poster) -and (Test-Path $video) -and (Get-Command ffmpeg -ErrorAction SilentlyContinue)) { & ffmpeg -y -ss 0 -i $video -frames:v 1 $poster }
}
foreach ($name in $assets.Keys) { if (!(Test-Path (Join-Path $dir $name))) { Write-Warning "Missing: $name" } }
