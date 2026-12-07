# 01 – Project Scope
**Project:** Campus Cafe Menu App | **Course:** CSI-513 Mobile Application Development | **Status:** Phase 1 complete

## Goal (one sentence)
A small Expo Router app where a student sees the cafe menu, taps items to build an order, and sees the running count and total.

## IN scope (we build exactly this)
| # | Feature | Assignment |
|---|---------|-----------|
| 1 | Landing hero (burger video + cafe name) | Theme / presentation |
| 2 | Menu in a FlatList (id, name, price) | Q1 |
| 3 | "N items on the menu" using `menu.length` | Q1 |
| 4 | "No items found" when the array is empty | Q1 |
| 5 | `MenuCard` component (border, padding, "Rs. 120", "No details yet") | Q2 |
| 6 | Tap a card → add to order; `Items` and `Total` update | Q3 |
| 7 | Clear Order button (`handleClear`) | Q3 |
| 8 | Part B written answers (table + 5 decisions) | Q4, Q5 |
| 9 | GitHub repo, one commit per question | Submission |

## OUT of scope (we do NOT build these)
Real database connection, login, payment, cart screen, favourites screen, order history, search, categories, images per item, animations beyond the hero video, multiple screens.
> Part B is a **written decision** exercise. We explain databases, we do not install them.

## Scope-creep rule
Before adding anything, ask: *"Is this written in the assignment?"* If no → it goes to the "Future ideas" list below, not into the code.

## Future ideas (parked, not built)
- Connect menu to Firestore/Supabase
- Save the cart with AsyncStorage
- Quantity per item (+ / −)

## Definition of done
- [ ] Q1 screenshot with 5 items, and one with empty list
- [ ] Q2 screenshot showing at least one "No details yet" card
- [ ] Q3 screenshot after taps, and after Clear Order
- [ ] Table + answers for Part B printed
- [ ] Repo link + screenshot of files and commits on the hard copy
