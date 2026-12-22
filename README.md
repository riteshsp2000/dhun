# Dhun

Name the Hindi song from a sliver of sound. The first clip is 0.1 seconds; every miss or skip opens a longer one (0.5s, 1s, 3s, 7s, 15s). Six tries.

- Genres: Sadabahar (1950s to 80s), 90s and 2000s, Naya Bollywood, Indie and Pop, plus a Mix of all four.
- Modes: one daily song per genre (new at midnight IST) and endless free play.
- Dhun hosts no music. Clips are the official 30-second previews, streamed from the iTunes Search API with Deezer as a backup.

## Develop

Sources live in `src/`. `node build.js` inlines them into the single `index.html` at the repo root, which is what GitHub Pages serves.

- `src/songs.js` is the catalogue: `[title, singers, film or album, year]`.
- `src/app.js` is the game.

## Saved preview clips

Apple's search API redirects iPhone browsers to the Music app, so the game never searches at play time. Each playable song has a saved preview address in `src/previews.js`; songs without one stay guessable but are never the answer.

To refresh or add clips, open the live site in a desktop browser:

- `?resolve` looks every song up (about 20 a minute, Apple's limit) and prints lines to paste into `src/previews.js`. `?resolve&only=retro3,naya12` does specific songs. A `?` before the matched title means the singer did not match; check those by hand.
- `?verify` loads every saved clip and lists any that no longer play.

## Sounds, vibration and reaction lines

Right and wrong guesses play a built-in effect and vibrate (toggle it under How to play). The effects are synthesised in the browser, so there are no audio files to ship.

To use your own clips instead, add a `sounds/` folder beside `index.html` with any of these mp3 files. Whichever exist replace the built-in effect for that moment:

- `win-1.mp3` to `win-6.mp3`: named the song from the 0.1s, 0.5s, 1s, 3s, 7s or 15s clip
- `lose.mp3`: ran out of tries
- `wrong.mp3`, `close.mp3`: a wrong guess, or a wrong song by the right singer or film

The lines shown on the result card live in `REACT_WIN`, `REACT_LOSE` and `REACT_WRONG` at the top of the feedback section in `src/app.js`.
