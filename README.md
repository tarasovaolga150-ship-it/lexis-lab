# Lexis Lab

A2 vocabulary trainer for English learners — combines a vocabulary reference (like Quizlet) with interactive practice games (like Wordwall).

## What's included

- **Словарь** — vocabulary list with categories, examples, and favorites
- **Match up** — pair English phrases with their translation (two columns)
- **Quiz** — multiple-choice translation quiz
- **Flash cards** — flip through word → translation → example
- **Unjumble** — reorder shuffled words into the correct sentence
- **Speaking cards** — random cards with a hidden hint, for oral practice
- **Spin the wheel** — spin for a random word + mini task
- **Group sort** — sort words into their correct category
- **Complete the sentence** — fill the blank in an example sentence
- **Find the match** — pair phrases and translations scattered in one mixed grid
- **Anagram** — unscramble the letters of a keyword
- **Open the box** — open numbered boxes to reveal a word + task
- **Matching pairs** — classic memory game with word/translation cards

All 12 interactivities from the original plan are built and wired into the task menu.

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Vite — just click **Deploy**. No extra config needed.

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Editing the word list

All vocabulary lives in `src/data/words.js`. Each entry looks like:

```js
{
  id: 'w16',
  phrase: 'take a break',
  translation: 'сделать перерыв',
  example: 'Let's take a break for five minutes.',
  category: 'Actions',
  type: 'verb phrase',
}
```

Add as many as you like — all games (Quiz, Flashcards, Unjumble, Match up) automatically pull from this list.

## Adding a new game

1. Create a new component in `src/components/games/`.
2. Import it in `src/App.jsx` and add a case to `renderScreen()`.
3. Flip its `active: true` in the `TASKS` array inside `src/components/TaskMenu.jsx`.
