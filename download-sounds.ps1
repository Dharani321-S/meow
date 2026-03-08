# Download script for Animal Sound Mode extension
# Run with: .\download-sounds.ps1
# Fetches free animal sounds and saves them to the sounds/ folder.

$soundsDir = Join-Path $PSScriptRoot "sounds"
$soundUrls = @{
    "cat.mp3"   = "https://www.jalamato.com/fx/animal/cleaned/cat.MP3"
    "dog.mp3"   = "https://www.jalamato.com/fx/animal/cleaned/Dogbark.mp3"
    "cow.mp3"   = "https://www.jalamato.com/fx/animal/cleaned/Cowmoo.mp3"
    "goat.mp3"  = "https://www.myinstants.com/media/sounds/screaming-goat.mp3"
    "lion.mp3"  = "https://orangefreesounds.com/wp-content/uploads/2024/03/Lion-roar-sound-effect.mp3"
    "chicken.mp3" = "https://www.myinstants.com/media/sounds/chicken_1.mp3"
    "monkey.mp3"  = "https://www.orangefreesounds.com/wp-content/uploads/2015/05/Mp3-monkey.mp3"
    "hyena.mp3"   = "https://www.orangefreesounds.com/wp-content/uploads/2016/02/Hyena-laugh.mp3"
    "dinosaur.mp3" = "https://orangefreesounds.com/wp-content/uploads/2025/02/Dinosaur-roar-sound-effect.mp3"
    "melody.mp3" = "https://orangefreesounds.com/wp-content/uploads/2025/10/Relaxing-asian-inspired-flute-music-intro.mp3"
    "sleep.mp3"  = "https://orangefreesounds.com/wp-content/uploads/2023/06/Free-night-sounds-for-sleep.mp3"
    "fart.mp3"   = "https://www.myinstants.com/media/sounds/realistic-fart.mp3"
    "faahh.mp3"  = "https://www.myinstants.com/media/sounds/goofy-ahh-sound.mp3"
    "zip.mp3"    = "https://www.orangefreesounds.com/wp-content/uploads/2019/07/Zipper-sound-effect.mp3"
    "iloveyou.mp3" = "https://www.myinstants.com/media/sounds/i-love-you_1.mp3"
    "macha.mp3"   = "https://www.myinstants.com/media/sounds/tamil-soundboard.mp3"
    "friendlaugh.mp3" = "https://orangefreesounds.com/wp-content/uploads/2024/06/Funny-laugh-sound-effect.mp3"
    "csk.mp3" = "https://www.orangefreesounds.com/wp-content/uploads/2020/07/Crowd-sound.mp3"
    "rcb.mp3" = "https://orangefreesounds.com/wp-content/uploads/2023/05/Crowd-ambience-sound-effect.mp3"
    "crunch.mp3" = "https://www.orangefreesounds.com/wp-content/uploads/2021/09/Crunch-sound.mp3"
    "snake.mp3" = "https://www.orangefreesounds.com/wp-content/uploads/2014/09/Rattlesnake-sound.mp3"
    "morningbirds.mp3" = "https://orangefreesounds.com/wp-content/uploads/2019/03/Sound-therapy-morning-birds.mp3"
    "thunder.mp3" = "https://orangefreesounds.com/wp-content/uploads/2020/10/Thunder-crashing-sound-effect.mp3"
    "peacock.mp3" = "https://www.orangefreesounds.com/wp-content/uploads/2021/01/Peacock-sound-effect.mp3"
    "dolphin.mp3" = "https://www.orangefreesounds.com/wp-content/uploads/2014/11/Dolphin-sound.mp3"
    "airplane.mp3" = "https://orangefreesounds.com/wp-content/uploads/2014/10/Airplane-sound.mp3"
    "elephant.mp3" = "https://www.orangefreesounds.com/wp-content/uploads/2016/04/Elephant-noise.mp3"
    "wolf.mp3" = "https://orangefreesounds.com/wp-content/uploads/2023/08/Wolf-howl-sound-effect.mp3"
    "parrot.mp3" = "https://www.orangefreesounds.com/wp-content/uploads/2021/04/Parrot-squawk-sound-effect.mp3"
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
