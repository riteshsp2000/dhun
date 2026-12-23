# Dhun

Name the Hindi song from a sliver of sound. The first clip is 0.1 seconds; every miss or skip opens a longer one (0.5s, 1s, 3s, 7s, 15s). Six tries.

- Genres: Sadabahar (1950s to 80s), 90s and 2000s, Naya Bollywood, Indie and Pop, Punjabi Hits, Desi Hip-Hop, plus a Mix of them all.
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

Guesses play a sound and vibrate. The Sound button has three switches: action sounds on or off, meme clips or the built-in tunes, and vibration. With no clips, the game uses built-in synthesised effects.

### Clip buckets

`sounds/sounds.json` decides which clips play when. Each bucket is a list of file names in the `sounds/` folder, and the game picks one at random each time (never the same one twice running):

| Bucket | Plays when |
| --- | --- |
| `correct_fast` | the song is named on the 1st or 2nd try |
| `correct` | the song is named on the 3rd to 6th try |
| `wrong` | a wrong guess, including right singer or film but wrong song |
| `out_of_tries` | the round ends without the song being named |

To add a clip: upload the audio file (mp3, m4a, wav or ogg; letters, digits, spaces, dots and dashes in the name) to `sounds/`, then add its file name to a bucket in `sounds/sounds.json`. No rebuild is needed. The same file can sit in more than one bucket.

A file that is listed but not uploaded yet is skipped. An empty bucket falls back to the built-in effect, and an empty `correct_fast` borrows from `correct`.

The lines shown on the result card live in `REACT_WIN`, `REACT_LOSE` and `REACT_WRONG` at the top of the feedback section in `src/app.js`.

## Loading

A round's whole 30-second preview is downloaded and decoded when the round is cued, so skipping to a longer clip never waits on the network. In free play the next song is decoded and the two after it are downloaded while you play, and one song for each other genre is downloaded in the background (skipped when the browser asks to save data).

## How sound is played

Every sound goes out through a plain `<audio>` element started directly from a tap. Song clips are cut to the exact length (0.1s, 0.5s and so on) as small in-memory WAV files, and the built-in tunes are rendered to WAV once at load. The Web Audio API is used only offline, for decoding and rendering, because iPhones silence a live Web Audio context when the page is backgrounded and do not always bring it back.

## How free play picks songs

The game remembers what has been played in this browser, across sessions and across genres. A song does not return until the songs you have not yet heard in that genre are used up, and after that the longest-ago ones come first. The order is shuffled with the browser's secure random source and spaced so the same singer or film does not come up twice in a row. Today's daily songs are kept out of free play, and the Mix daily is never the same song as another genre's daily.
