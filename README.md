# 🐾 Animal Sound Mode

A fun Chrome extension that turns normal browsing into an animal sound experience! Every click, scroll, keystroke, or page load plays a random animal sound.

## Features

- **Sound Modes**: Cat, Dog, Farm, Cow, Lion, Monkey, Hyena, Dino, Melody, Crunch, Snake, Birds, Thunder, Peacock, Dolphin, Airplane, CSK, RCB, Crazy, Love, Macha, Friend Laugh, Mystery, Venam, or Random
- **Animal + Fun Sounds**: Cat, dog, cow, goat, chicken, lion, monkey, hyena, dinosaur + fart/zip/faahh + melody + CSK/RCB crowd + voice + friend laugh + crunch/snake/birds/thunder/peacock/dolphin/airplane + mystery animals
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
- **Cow Mode** 🐄 – Only cow moo
- **Lion Mode** 🦁 – Only lion roar
- **Monkey Mode** 🐒 – Only monkey sound
- **Hyena Mode** 🐺 – Only hyena laugh
- **Dino Mode** 🦖 – Only dinosaur roar
- **Melody Mode** 🎶 – Melody track
- **Crunch** 🍪 – Crunch sound only
- **Snake** 🐍 – Snake hiss only
- **Birds** 🌅 – Morning birds chirping
- **Thunder** ⛈ – Thunder only
- **Peacock** 🦚 – Peacock sound only
- **Dolphin** 🐬 – Dolphin sound only
- **Airplane** ✈️ – Airplane flyby only
- **CSK Mode** 💛 – CSK style crowd / stadium theme
- **RCB Mode** 🔴 – RCB style crowd / stadium theme
- **Crazy Mode** 🤪 – Keyboard → random animals, scroll → roar, double-click → goat scream
- **Love Mode** ❤️ – “I love you” toy-style voice
- **Macha Mode** 🧑‍🤝‍🧑 – Tamil “macha” meme voice
- **Friend Laugh** 😄 – Light, heaven-like friend laugh
- **Mystery Mode** ❓ – Random rare animals (elephant, wolf, parrot)
- **Venam** 🚫 – Mute (no sound)
- **Random Mode** 🎲 – Any sound (default)

## License

The extension code is free to use. Sound files are from various free sources (jalamato.com, myinstants.com, orangefreesounds.com) – check their respective licenses for usage.
