# 03 – Project Documentation (living record)
Update the **Phase log** after every phase. This is your evidence and your viva notes.

## Setup (first time)
```bash
npx create-expo-app@latest campus-cafe
cd campus-cafe
npm run reset-project        # clears the starter into app-example/ and makes a blank app/
npx expo install expo-video  # for the hero video
# now copy this project's folders over: app/, components/, constants/, data/, assets/, docs/
npx expo start               # press w for web, or scan the QR code with Expo Go
```
If the starter template differs on your machine, the only requirement is: `app/index.js` + `app/_layout.js` exist and `expo-video` is installed.

## Phase log
| Phase | What | Files | Commit message | Done |
|-------|------|-------|----------------|------|
| 0 | Project setup + docs | `docs/*`, `constants/theme.js` | `chore: setup project and docs` | ☐ |
| 1 | Q1 Menu list, count, empty message | `data/menu.js`, `app/index.js`, `app/_layout.js` | `feat: Q1 menu FlatList and empty state` | ☐ |
| 2 | Q2 MenuCard component | `components/MenuCard.js` | `feat: Q2 MenuCard component` | ☐ |
| 3 | Q3 Order total + Clear | `components/OrderBar.js`, `app/index.js` | `feat: Q3 order total and clear` | ☐ |
| 4 | Landing hero | `components/HeroBanner.js`, `assets/videos/` | `feat: landing hero video` | ☐ |
| 5 | Part B answers | `docs/04-part-b-databases.md` | `docs: Q4 and Q5 database answers` | ☐ |

> The assignment gives a mark for **a commit after each question**. Don't upload everything in one commit. You can build in this order by adding the files phase by phase (for Q1, the first version of `index.js` can show plain `<Text>` rows before MenuCard exists).

## Testing checklist (take screenshots)
| Test | Expected |
|------|----------|
| App opens | Video plays, "Campus Cafe", "5 items on the menu" |
| Scroll | 5 cards; Chicken Pizza and Club Sandwich show "No details yet" |
| Tap Chicken Burger, then French Fries | `Items: 2`, `Total: Rs. 400` |
| Tap Clear Order | `Items: 0`, `Total: Rs. 0` |
| Set `menu = []` in `data/menu.js` | "0 items on the menu" and "No items found" |

## Likely teacher questions (practice answers)
- **Why FlatList, not map()?** It only renders visible rows, so it stays fast with long lists. `keyExtractor` gives each row a unique key.
- **Why `StyleSheet.create`?** Groups styles, validates them, and keeps them out of the JSX.
- **Why is state in index.js, not in MenuCard?** Both the cards and the OrderBar need the same count/total, so the parent owns it.
- **What does `onPress={() => handleAddItem(item)}` do?** It wraps the call in an arrow function so `item` is passed only when the tap happens, not when the screen renders.
- **Why `menu.length`?** The count updates automatically if the array changes.
- **What happens when `details` is missing?** `details ? details : 'No details yet'`; undefined is falsy.

## Recommendations (mistakes / risks I noticed)
1. **Your brief says "each item has details", but the assignment says give details to *some* items, not all.** Marks depend on showing "No details yet", so I left two items without details. Don't add them.
2. **"Website" vs app:** the assignment is an Expo Router *mobile* app. It also runs in a browser (`w`), but submit it as the Expo app.
3. **Make commits per question** and keep the screenshot of the commit list for the hard copy.
4. **"Part A marks are given only for what they show"**: screenshots must include the empty list and the screen after Clear Order; don't forget them.
5. **Button function names must start with `handle`**: already done (`handleAddItem`, `handleClear`).
6. **Check the hero video on your phone.** If it doesn't play in Expo Go, the app still works (dark background); mention it, don't spend time on it.
7. **Part B:** use the official docs links, keep each table box to 3–6 words, and be ready to defend each choice.
8. **Don't add** login, real database, or more screens. It will cost you explanation time, not marks.
