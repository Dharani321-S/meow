# 🐾 Animal Sound Mode

A fun Chrome extension that turns normal browsing into an animal sound experience! Every click, scroll, keystroke, or page load plays a random animal sound.

## Features

- **5 Sound Modes**: Cat, Dog, Farm, Jungle, or Random
- **7 Animal Sounds**: Cat meow, dog bark, cow moo, goat scream, lion roar, chicken cluck, monkey
- **Smart Cooldown**: Prevents sound overlap with 800ms delay between plays
- **Debounced Events**: Scroll and keypress are debounced to avoid sound spam

## Installation

### 1. Download the sounds

Run the download script to fetch free animal sounds:

**PowerShell (Windows):**
```powershell
.\download-sounds.ps1
```

**Node.js:**
```bash
node download-sounds.js
```

### 2. Load the extension in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right)
3. Click **Load unpacked**
4. Select the `e:\funny` folder (or wherever you extracted the extension)

### 3. Start browsing!

Click the extension icon to choose your mode, then browse any website. Sounds play on:
- Mouse clicks
- Keyboard typing
- Scrolling
- Opening new pages

## Files

| File | Purpose |
|------|---------|
| `manifest.json` | Extension config (Manifest V3) |
| `content.js` | Injects into pages, detects actions, plays sounds |
| `popup.html` | Mode selection UI |
| `popup.js` | Saves user's mode preference |
| `style.css` | Popup styling |
| `sounds/` | Animal sound MP3 files |
| `download-sounds.ps1` | PowerShell script to fetch sounds |
| `download-sounds.js` | Node.js script to fetch sounds |

## Modes

- **Cat Mode** 🐱 – Only cat meows
- **Dog Mode** 🐕 – Only dog barks
- **Farm Mode** 🌾 – Cow, goat, chicken
- **Jungle Mode** 🌴 – Lion, monkey
- **Random Mode** 🎲 – Any animal (default)

## License

The extension code is free to use. Sound files are from various free sources (jalamato.com, myinstants.com, orangefreesounds.com) – check their respective licenses for usage.
