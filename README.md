# Etymon

A daily etymology trainer: Greek and Latin roots, prefixes and suffixes, drilled with spaced repetition, then used to infer the meaning of words you have never seen.

Install it to a phone home screen (Share → Add to Home Screen). It runs entirely offline — all state lives in `localStorage`, nothing is sent anywhere.

## How a session works

| Card | What it asks |
|---|---|
| **New piece** | the form, its gloss, where it came from, its cognates, words built on it |
| **Meaning recall** | `hyper-` → pick the meaning |
| **Form recall** | "over, beyond" → pick the piece |
| **Spot it** | which of these words is built on `loqu-` |
| **Word discovery** | a segmented word with the pieces visible → infer the meaning → every piece is then glossed |

Sessions are ~24 cards, three new pieces a day. Roughly a third of every session is word discovery, so the practice stays on the actual skill: reading a strange word through its parts.

## Scheduling

Per item: `{n, ok, bad, st (streak), e (ease 1.3–2.9), i (interval days), due}`.

- correct → `e += 0.06`, `i = i × e` (floor 0.7d, cap 240d)
- wrong → `e -= 0.18`, `i = 0.22d`, streak reset, and the card is re-queued four cards later
- `trouble = (bad×2.2 + streak===0 ? 2 : 0) / (n+1)` orders the review queue, so what you miss comes back first
- ~20% of each session is pulled from long-interval items regardless of due date, to keep old material alive
- a piece appears at most 3× in a session (2× once you have answered it twice), never twice in a row

## Content

- 138 morphemes: 47 prefixes, 24 suffixes, 67 roots — each with an origin note, cognates, and examples
- 128 words, each with a real morphological split, a note, and two distractors built from plausible misreadings

`ORDER_HEAD` in `app.js` is the teaching sequence. It is hand-ordered so each day's pieces combine with earlier ones — day 1 is `bio`, `-logy`, `geo` (biology, geology); day 2 adds `tele`, `phon`, `photo` (telephone).

To extend the bank, add entries to `data-morphs.js` / `data-roots.js` / `data-words.js` keeping the same shape, then bump the cache name in `sw.js` so phones pick up the new files.

## Files

```
index.html      app shell + styles
app.js          state, scheduler, session builder, views
data-morphs.js  prefixes + suffixes
data-roots.js   roots
data-words.js   word bank
sw.js           offline cache (network-first documents, cache-first assets)
manifest.json   install metadata
icon.svg        icon
```
