# 🎉 Party Trivia Night (Kids & Adults)

A Kahoot-style real-time party trivia app built with static HTML/JS + Firebase Realtime Database + GitHub Pages.

- **Players:** open the site URL on their phone, type their name, and answer with 4 colored shape buttons.
- **Host:** open `?view=host` on a TV / laptop / shared screen to pick a trivia pack, watch answers come in, reveal answers + fun facts with the vote breakdown, and crown winners on the podium.

Fair-play rules built in: answer options are shuffled every round, the TV shows only *how many* players have answered until the reveal, and phones stop taking answers when the timer hits 0.

---

## Included Trivia Packs (`games.js` — 8 Packs, 107 Unique Questions)

1. **🎬 Tollywood & Telugu Cinema** *(Adults — 16 rounds)*: *Mayabazar*, *Sankarabharanam*, *Athadu*, *Pokiri*, *Bommarillu*, *Magadheera*, *Eega*, *Baahubali*, *Rangasthalam*, *Mahanati*, *Gabbar Singh*, *Pushpa*, *RRR*, *Kalki 2898 AD*, plus visual emoji clues.
2. **🎧 Teens & Tweens Challenge** *(Kids 10+ — 15 rounds)*: Gaming (Minecraft, Pokémon, Nintendo), Spider-Verse, Avatar, Space, Science, Brain Teasers & Optical Illusions.
3. **🌟 Family Mix: Kids vs. Adults** *(All Ages — 14 rounds)*: Charminar, Cricket, *Baahubali*, Pixar (*Inside Out 2*, *Toy Story*, *Coco*), Sankranti, Ugadi, South Indian food, Science & Geography.
4. **🖼️ Picture & Puzzle Blitz** *(Visual Round — 10 rounds)*: All-visual puzzles using custom SVG cards in `images/` (World Wonders, Stroop Trick, Geometry, Dice & Clock Logic, Emoji Clues, Solar Eclipse).
5. **🍛 Indian Food, Cricket & Culture** *(All Ages — 14 rounds)*: Pesarattu, Gongura, Banganapalli, Kuchipudi, Chandrayaan-3, Chess, Rupee `₹`, 2011 World Cup & Kabaddi.
6. **🎵 Telugu & Indian Music Beats** *(Adults — 12 rounds)*: SPB, Sid Sriram, DSP, Ilaiyaraaja, A. R. Rahman, Anirudh, K. S. Chithra, S. Thaman & classic soundtracks.
7. **🚀 Science, Space & Tech** *(Kids 10+ & Adults — 14 rounds)*: Planets, Speed of Light, Computing/Binary/CPU, Biology, Genetics, Electricity & Voyager 1.
8. **🧩 Riddles & Wordplay** *(All Ages — 12 rounds)*: Lateral-thinking riddles and trick questions for everyone.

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

> **Tip:** Avoid clicking **Reset game** on the old `baby_shower` app while running a party game here, since `baby_shower` clears the entire `game/` node.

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
  correct: 1, // 0-3, index in the options list above (options are shuffled on screen each round)
  funFact: "Optional 1-liner shown on the reveal screen!"
}
```

---

## Live Hosting (GitHub Pages)

- **Repo:** https://github.com/gtadiparthi/party-trivia
- **Player URL:** https://gtadiparthi.github.io/party-trivia/
- **Host URL:** https://gtadiparthi.github.io/party-trivia/?view=host

Push any edits on `main` (`git push origin main`) and GitHub Pages updates automatically.

The host lobby shows a QR code for the player URL (`images/join-qr.svg`). It only appears when the host
page is opened from the URL in `JOIN_QR_URL` in `index.html`. If the site ever moves, update that constant
and regenerate the image:

```bash
npx qrcode@1.5.4 -o images/join-qr.svg "https://gtadiparthi.github.io/party-trivia/"
```
