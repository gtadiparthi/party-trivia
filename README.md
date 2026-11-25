# 🎉 Party Trivia Night (Kids & Adults)

A Kahoot-style real-time party trivia app built with static HTML/JS + Firebase Realtime Database + GitLab Pages.

- **Players:** open the site URL on their phone, type their name, and answer with 4 colored shape buttons.
- **Host:** open `?view=host` on a TV / laptop / shared screen to pick a trivia pack, watch live vote bars, reveal answers + fun facts, and crown winners on the podium.

---

## Included Trivia Packs (`games.js`)

1. **🎬 Tollywood & Telugu Cinema** *(Adults)* — 16 rounds from golden classics (*Mayabazar*, *Sankarabharanam*) and 2000s favorites (*Athadu*, *Pokiri*, *Bommarillu*, *Magadheera*, *Eega*) to modern blockbusters (*Baahubali*, *Rangasthalam*, *Mahanati*, *Pushpa*, *RRR*, *Kalki 2898 AD*), including visual emoji-clue cards.
2. **🎧 Teens & Tweens Challenge** *(Kids 10+)* — 15 rounds covering gaming (Minecraft, Pokémon, Nintendo), Spider-Verse, space, science, brain teasers, and optical illusions.
3. **🌟 Family Mix: Kids vs. Adults** *(All Ages)* — 14 rounds blending Indian landmarks & culture, cricket, Pixar, Tollywood hits, science, and visual puzzles.
4. **🖼️ Picture & Puzzle Blitz** *(Visual Round)* — 10 fast visual-only rounds using custom illustrations in `images/`.

> **Switching games mid-party:** After Game Over, click **Play Another Game (Keep Players)** so nobody has to re-enter their name on their phone!

---

## Firebase Setup (Reused from `baby_shower`)

`index.html` reuses the existing `baby-shower-quiz-f9d89` Firebase config and stores data under:

```js
const GAME_PATH = "game/party_trivia";
```

Because it lives under `game/`, it works immediately with your existing Firebase Realtime Database rule:

```json
{
  "rules": {
    "game": {
      ".read": true,
      ".write": true
    }
  }
}
```

> **Tip:** Avoid clicking **Reset game** on the old `baby_shower` app while running a party game here, since `baby_shower` clears the whole `game/` node.

---

## Test Locally

```bash
cd /Users/gopal/code/community/party-trivia
python3 -m http.server 8000
```

- **Host view:** http://localhost:8000/?view=host
- **Player view (second tab):** http://localhost:8000/

---

## Customize Questions & Photos

Open `games.js` and edit `GAME_PACKS`. You can mix **text-only** rounds and **image** rounds:

```js
{
  category: "Family Photo",
  image: "images/our-trip.jpg", // optional — omit for text-only questions
  question: "Where was this photo taken?",
  options: ["Goa", "Araku Valley", "Munnar", "Coorg"],
  correct: 1, // 0-3
  funFact: "Optional 1-liner shown on the reveal screen!"
}
```

---

## Deploy to GitLab Pages (Reusing Your GitLab Account)

Because GitLab Pages serves one `public/` site per repository, create a **new repository** on your same GitLab account (`gitlab.com/gopal-insiteai`) so it gets its own URL without overwriting your existing `guess_game` baby shower page:

```bash
cd /Users/gopal/code/community/party-trivia
git init -b main
git add .
git commit -m "Party trivia night app"
git remote add origin git@gitlab.com:gopal-insiteai/party-trivia.git
git push -u origin main
```

GitLab will automatically run `.gitlab-ci.yml` (`pages` job) and publish your live URL under **Deploy → Pages**.

*(If you instead want to replace the old baby shower site at `https://guess-game-d5e260.gitlab.io`, you can push this folder's files to `git@gitlab.com:gopal-insiteai/guess_game.git` — or put it in a subfolder there.)*

