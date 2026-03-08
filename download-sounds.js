/**
 * Download script for Animal Sound Mode extension
 * Run with: node download-sounds.js
 * Fetches free animal sounds and saves them to the sounds/ folder.
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const SOUNDS_DIR = path.join(__dirname, 'sounds');

// Sound URLs from free sources (jalamato.com, myinstants.com, orangefreesounds.com)
const SOUND_URLS = {
  'cat.mp3': 'https://www.jalamato.com/fx/animal/cleaned/cat.MP3',
  'dog.mp3': 'https://www.jalamato.com/fx/animal/cleaned/Dogbark.mp3',
  'cow.mp3': 'https://www.jalamato.com/fx/animal/cleaned/Cowmoo.mp3',
  'goat.mp3': 'https://www.myinstants.com/media/sounds/screaming-goat.mp3',
  'lion.mp3': 'https://www.jalamato.com/fx/animal/cleaned/Lionroar.mp3',
  'chicken.mp3': 'https://www.myinstants.com/media/sounds/chicken_1.mp3',
  'monkey.mp3': 'https://www.orangefreesounds.com/wp-content/uploads/2015/05/Mp3-monkey.mp3'
};

function download(url) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    protocol.get(url, { headers: { 'User-Agent': 'AnimalSoundMode/1.0' } }, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => resolve(Buffer.concat(chunks)));
      res.on('error', reject);
    }).on('error', reject);
  });
}

async function main() {
  if (!fs.existsSync(SOUNDS_DIR)) {
    fs.mkdirSync(SOUNDS_DIR, { recursive: true });
  }

  console.log('Downloading animal sounds...\n');

  for (const [filename, url] of Object.entries(SOUND_URLS)) {
    try {
      const data = await download(url);
      const filepath = path.join(SOUNDS_DIR, filename);
      fs.writeFileSync(filepath, data);
      console.log(`  ✓ ${filename}`);
    } catch (err) {
      console.log(`  ✗ ${filename} - ${err.message}`);
    }
  }

  console.log('\nDone! Load the extension in Chrome to use Animal Sound Mode.');
}

main();
