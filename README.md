# LifeByte

A text life simulator for iPhone, played in Safari or from the Home Screen. Press the stamp to live another year, deal with whatever happens, and try to end up with an interesting certificate.

All art is generated in code (`js/avatar.js`, `js/icons.js`, the rosette in `js/ui.js`) and all writing, names and brands are original. The headline font is Zilla Slab, under the SIL Open Font License (`fonts/OFL.txt`). There are no purchases, ads, accounts or network calls.

## Play it

```
node serve.mjs
```

Open the printed address. On a phone, use the "On your phone" address while on the same Wi-Fi.

To install it properly on an iPhone, host this folder on any static HTTPS host (there is no build step), open it in Safari, then choose Share, Add to Home Screen. HTTPS is what enables offline play.

Lives are saved on the device. Use Registry, Back up and restore to move them.

## Layout

| File | What it holds |
| --- | --- |
| `js/data.js` | Countries, names, jobs, prices, treasures, animals |
| `js/events.js` | The yearly event cards |
| `js/core.js` | State, people, money, effects, crime |
| `js/life.js` | Birth, ageing, school, work years, death, heirs |
| `js/special.js`, `ventures.js`, `modes.js` | Special careers, businesses, royalty, vampires, magic |
| `js/goals.js` | Seals, achievements, challenges |
| `js/menu-*.js` | Every menu, as plain data |
| `js/ui.js`, `games.js` | Rendering and minigames |

To add an event, copy any `e(...)` line in `js/events.js`. When you change files, bump the cache name in `sw.js`.

## Tests

```
node test/fuzz.mjs 1 40      # seed, seconds: presses every button at random and checks the results
node test/balance.mjs 400    # how ordinary lives turn out
```
