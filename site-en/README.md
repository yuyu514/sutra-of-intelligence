# THE SUTRA OF INTELLIGENCE — An Uncertain Archive (English edition)

An interactive spatial edition of *The Sutra of Intelligence*, an 18-plate risograph book about AI, trust, and "AI as religion".
The visual and interaction logic follows Olafur Eliasson's online work *Your uncertain archive*: an archive is not a warehouse of the past but a machine that keeps producing new relationships.

This folder is the **English-only edition**. The bilingual edition (Chinese interface, EN / 中文 toggle in the reader) lives in `../site/`.

## Open it

Double-click `index.html`. Pure static: no server, no external dependency, no network requests. Every asset is local in `assets/`.

## Five chapters

| Chapter | Contents | Plates |
| --- | --- | --- |
| I · THE BOOK | Cover, contents | 01–02 |
| II · FRAGMENTS OF HUMAN VOICES | We ask / return / trust / confess / believe | 03–07 |
| III · THE EVOLUTION OF TRUST | Uncertainty, repetition, control | 08–09 |
| IV · THE HISTORY OF AI | 1950s → 2024–2026 | 10–14 |
| V · AI AS RELIGION | Survey, seven dimensions, Islam / Buddhism, the magnified detail | 15–18 |

## Interaction

- **Drag** to travel through the field; **scroll** to zoom; **arrow keys** to pan.
- **Click any plate** to read it: large image, the English text, and a short reading note. `←` / `→` turn pages, `ESC` closes.
- **Legibility follows proximity.** A plate's sharpness, brightness and size are driven by how close it sits to the centre of your view; distant pages are only a rumour of themselves. That is the mechanism of the uncertainty.
- **MAGNIFY** (plate 16): a lens mode — drag and scroll to inspect the annotated detail.
- **DRIFT**: scatters the archive again, recombining accidental adjacencies.
- **ADD YOUR VOICE**: write one sentence; it becomes a page floating in the same field, stored locally (`localStorage: sutra.voices.v1`) and still there next time.
- Reading progress is remembered (`sutra.read.v1`); the bottom right shows `READ n / 18`.

## Deep links

`index.html?auto=1` skips the cover; `?ch=1..5` flies to a chapter; `?plate=5` opens a plate directly; `?plate=16&lens=1` opens the lens.

## Files

```
site-en/
├── index.html          structure
├── styles.css          all styling (riso palette / reader / drawer / responsive)
├── app.js              the 18 plates' English text and notes + field renderer + interaction
├── assets/full/01–18.jpg     reading images (1800px high, q86)
├── assets/thumb/01–18.jpg    floating thumbnails (620px, q82)
└── preview/            four interface screenshots
```

Palette taken from the book: apricot `#F0C081`, scarlet `#B21F2E`, ultramarine `#132D8B`, pale blue `#8BB6D2`, yellow `#F2D24B`, ink `#0B0A09`.

## Notes on the build

- The 3D is a hand-built pseudo-perspective (screen position follows the camera pan; depth only drives size, opacity, blur). No three.js — zero dependencies, instant load, works on mobile.
- Source images are 19843 × 28063 px; the web edition uses a 1800px-high version. Print-grade originals remain in `../书/`.
- All copy is English: the book's printed text is transcribed as written, and the reading notes are written for this edition.
