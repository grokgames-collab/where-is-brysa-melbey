# Where is Brysa Melbey?

A browser mystery inspired by *Where in the World is Carmen Sandiego?* You are a detective for the **C.L.U.E. Agency** (Central League of Undercover Experts). Brysa Melbey, M.D. has stolen the **Garnet Emerald** — a baseball-size gem, half ruby red and half emerald green — and is on the run across Egypt, China, India, Greece, the Middle East, and the U.S.A.

Melbey’s face and gender are a secret: you will only ever see a silhouette in a long coat and a wide hat.

**Play online:** [https://grokgames-collab.github.io/where-is-brysa-melbey/](https://grokgames-collab.github.io/where-is-brysa-melbey/)

A typical case takes about 15–25 minutes. Designed for middle-school students (geography, history, and culture questions), and for anyone who wants a polished detective chase.

---

## Play

### In the browser
Open the [live game on GitHub Pages](https://grokgames-collab.github.io/where-is-brysa-melbey/). No install needed. Best with sound on.

### One-file download (offline)
Download **[where-is-brysa-melbey.html](https://github.com/grokgames-collab/where-is-brysa-melbey/raw/main/where-is-brysa-melbey.html)** and double-click it. Everything — graphics, fonts, music, and code — is packed into that single file. It works offline in Chrome, Edge, Firefox, or Safari. You do not need any other files.

### From this folder
If you cloned the repository, open `index.html` in the same way (keep the `css/`, `js/`, and `assets/` folders next to it).

---

## How to play

1. **Choose a detective.** Six agents, with fun names and portraits — no typing your own name.
2. **Investigate.** Every city has three places to visit. Witnesses share clues about where Melbey went next, but you must **answer their question** to crack each clue. Visits cost game hours; a wrong answer costs an extra hour.
3. **Depart by plane.** Use your clues to pick the next city. If nobody has seen Melbey, you took a wrong turn — fly back and try again. A shadowy sighting means you are on the trail!
4. **Crime Computer.** Melbey hides behind one of eight cover identities. Enter the disguise clues you collect (coat color, hobby, snack, getaway ride, signature item) to get an **arrest warrant**. No warrant, no arrest.
5. **Beat the clock.** The case starts Monday at 9:00 AM. Flights and questioning use up hours, and you sleep from 11 PM to 7 AM. Catch Melbey before the deadline.
6. **Case File.** All clues are saved here, along with an Almanac of every city.
7. **Make the arrest.** In the final city, Melbey is hiding at one location. Find the hideout **with the right warrant**. Faster real time and more correct answers mean a higher score. If you catch Melbey, enter two initials for the Hall of Fame.

**Controls:** mouse, or keyboard (`1`–`4` for actions, `A`–`D` for answers, arrows and Enter, Esc to go back, `M` to mute).

Scores are stored in this browser only (`localStorage`). Reset them in Settings.

---

## Scoring

Shown line by line after a capture:

- +2,000 for catching Melbey
- +250 per correct answer, −75 per wrong answer
- Accuracy bonus up to +1,500
- +200 per correct flight, −150 per wrong turn
- Speed bonus up to +3,000 (full bonus at 10 minutes or under; none at 40 minutes)
- +15 per game hour left
- +250 per rank level

Ranks run from Rookie to Super Sleuth. Higher ranks get tighter deadlines.

---

## Rebuilding the single-file game

From this repository (Python 3, with Pillow):

```bash
python3 tools/build_single_html.py
```

That writes `where-is-brysa-melbey.html` and, when present, also copies it to `/workspace/where-is-brysa-melbey-single.html`. Optional flags: `--quality 80`, `--no-webp`, `--out path.html`.

```bash
python3 tools/verify_single_html.py
```

opens the packed file from an empty temp folder in headless Chrome and checks that fonts, images, and a full case through the Hall of Fame work with no console errors or network requests.

---

## Credits

- Game, writing, and original art direction: a C.L.U.E. Agency production.
- Display fonts: [Bungee](https://github.com/googlefonts/bungee), [Fredoka](https://github.com/undercasetype/Fredoka-One), [Special Elite](https://github.com/googlefonts/special-elite), and [Share Tech Mono](https://github.com/googlefonts/share-tech-mono) (SIL Open Font License / Apache; licenses in `assets/fonts/`).
- World map outlines: [Natural Earth](https://www.naturalearthdata.com/) (public domain).
- Music and sound effects are synthesized in the browser — there are no audio files to download.

Inspired by the classic *Where in the World is Carmen Sandiego?* games, with respect and affection. This is an unofficial fan-style original and is not affiliated with any rights holder of those games.
