# 02 – Project Architecture
Rule: **one file = one job**. A beginner should be able to explain each file in one sentence.

## Folder structure
```
campus-cafe/
├── app/
│   ├── _layout.js        Root layout: no header, light status bar
│   └── index.js          THE screen. Holds state (itemCount, total) and the FlatList
├── components/
│   ├── HeroBanner.js     Landing section: looping video + cafe name
│   ├── MenuCard.js       One food card (name, price, details, onPress)
│   └── OrderBar.js       Bottom bar: Items, Total, Clear Order button
├── data/
│   └── menu.js           The 5 menu items (array of objects)
├── constants/
│   └── theme.js          Colour palette (from the video)
├── assets/videos/
│   └── burger.mp4        Landing video
└── docs/                 Scope, architecture, documentation, Part B
```

## How data flows
```
data/menu.js ──► app/index.js ──► FlatList ──► MenuCard (one per item)
                     │                              │
                     │◄──────── onPress ────────────┘   (tap = handleAddItem)
                     │
          state: itemCount, total
                     │
                     └──► OrderBar (shows values, Clear → handleClear)
```
**State lives in one place (index.js).** Components only receive props and show them. This is the key idea to explain to your teacher: *"props go down, events go up."*

## Component contracts
| Component | Props | Does | Does NOT |
|-----------|-------|------|----------|
| `MenuCard` | `name`, `price`, `details?`, `onPress` | Shows card, "Rs. X", fallback text | Know about the order or total |
| `OrderBar` | `itemCount`, `total`, `onClear` | Shows numbers and button | Change state itself |
| `HeroBanner` | `cafeName` | Plays video, shows title | Know about the menu |

## Functions in index.js (all button functions start with `handle`)
| Function | Triggered by | Effect |
|----------|--------------|--------|
| `handleAddItem(item)` | Tap on a card | `itemCount + 1`, `total + item.price` |
| `handleClear()` | Clear Order button | both back to `0` |

## Libraries used (keep it small)
`expo-router` (navigation/file routing), `expo-video` (hero video), `react-native-safe-area-context` (safe edges). Nothing else.

## Design decisions (and why)
- **Single screen** – the assignment asks for `app/index.js` only; more screens = more to explain.
- **Hero as `ListHeaderComponent`** – the hero scrolls away with the list, so no extra scroll code.
- **OrderBar outside the FlatList** – so Items/Total stay visible ("below the list").
- **Menu in `data/menu.js`** – changing the data never touches the UI code (this also sets up the Part B discussion).
