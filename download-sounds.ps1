# Download script for Animal Sound Mode extension
# Run with: .\download-sounds.ps1
# Fetches free animal sounds and saves them to the sounds/ folder.

$soundsDir = Join-Path $PSScriptRoot "sounds"
$soundUrls = @{
    "cat.mp3"   = "https://www.jalamato.com/fx/animal/cleaned/cat.MP3"
    "dog.mp3"   = "https://www.jalamato.com/fx/animal/cleaned/Dogbark.mp3"
    "cow.mp3"   = "https://www.jalamato.com/fx/animal/cleaned/Cowmoo.mp3"
    "goat.mp3"  = "https://www.myinstants.com/media/sounds/screaming-goat.mp3"
    "lion.mp3"  = "https://www.jalamato.com/fx/animal/cleaned/Lionroar.mp3"
    "chicken.mp3" = "https://www.myinstants.com/media/sounds/chicken_1.mp3"
    "monkey.mp3"  = "https://www.orangefreesounds.com/wp-content/uploads/2015/05/Mp3-monkey.mp3"
}

if (-not (Test-Path $soundsDir)) {
    New-Item -ItemType Directory -Path $soundsDir | Out-Null
}

Write-Host "Downloading animal sounds...`n"

foreach ($file in $soundUrls.Keys) {
    $url = $soundUrls[$file]
    $path = Join-Path $soundsDir $file
    try {
        Invoke-WebRequest -Uri $url -OutFile $path -UseBasicParsing -UserAgent "AnimalSoundMode/1.0"
        Write-Host "  [OK] $file"
    } catch {
        Write-Host "  [FAIL] $file - $($_.Exception.Message)"
    }
}

Write-Host "`nDone! Load the extension in Chrome to use Animal Sound Mode."
