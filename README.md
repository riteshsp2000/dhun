# Dhun

Name the Hindi song from a sliver of sound. The first clip is 0.1 seconds; every miss or skip opens a longer one (0.5s, 1s, 3s, 7s, 15s). Six tries.

- Genres: Sadabahar (1950s to 80s), 90s and 2000s, Naya Bollywood, Indie and Pop, plus a Mix of all four.
- Modes: one daily song per genre (new at midnight IST) and endless free play.
- Dhun hosts no music. Clips are the official 30-second previews, streamed from the iTunes Search API with Deezer as a backup.

## Develop

Sources live in `src/`. `node build.js` inlines them into the single `index.html` at the repo root, which is what GitHub Pages serves.

- `src/songs.js` is the catalogue: `[title, singers, film or album, year]`.
- `src/app.js` is the game.
