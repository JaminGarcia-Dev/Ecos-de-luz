param(
    [Parameter(Mandatory=$true)]
    [string]$RutaAudio
)

$ErrorActionPreference = "Stop"
$Destino = Join-Path $PSScriptRoot "video-remotion\public\audio\voiceover.mp3"
Copy-Item -Path $RutaAudio -Destination $Destino -Force
Write-Host "Audio copiado a $Destino"

Push-Location (Join-Path $PSScriptRoot "video-remotion")
try {
    npx.cmd remotion render src/index.ts EcosComercial ../ecos-de-luz-comercial.mp4 --props=props-voz.json --codec h264 --crf 17 --browser-executable="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --overwrite
    Write-Host "¡Video renderizado con tu Voice-Off en presentacion/ecos-de-luz-comercial.mp4!"
} finally {
    Pop-Location
}
