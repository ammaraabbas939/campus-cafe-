# 04 – Part B: Where Should the Cafe Keep Its Data?

## Q4 – Know Your Databases
Local: **AsyncStorage**, **SQLite** · Cloud: **Supabase**, **Firebase Firestore**

| | **AsyncStorage** <br>https://react-native-async-storage.github.io/async-storage/ | **SQLite (expo-sqlite)** <br>https://docs.expo.dev/versions/latest/sdk/sqlite/ | **Supabase** <br>https://supabase.com/docs | **Firebase Firestore** <br>https://firebase.google.com/docs/firestore |
|---|---|---|---|---|
| **Storage structure** | NoSQL key–value strings | Tabular SQL | Tabular SQL (Postgres) | Object-based NoSQL documents |
| **Best data type** | Small flexible values | Structured relational data | Structured relational data | Flexible, changing data |
| **Offline support** | Fully works offline | Fully works offline | Needs internet connection | Offline cache (SDK-dependent) |
| **Ideal use case** | Settings, tokens, small cache | Large local structured data | Orders, users, reports | Live-syncing app data |
| **Scalability** | Small data only | Limited to one device | Scales with cloud plan | Scales automatically, cloud |

> Check the exact wording against each doc page before printing; docs change, and your teacher asked for the official documentation.

## Q5 – Decide for the Cafe
| Data | Database | One reason (from the table) |
|------|----------|-----------------------------|
| a) Menu and prices (owner edits daily) | **Firebase Firestore** | Flexible documents and live-syncing cloud data suit daily changes |
| b) Favourite items (stay on phone) | **AsyncStorage** | Small flexible values, fully works offline |
| c) Cart before order is placed | **AsyncStorage** | Small temporary data, works offline, survives app close |
| d) Confirmed orders (staff must see) | **Supabase** | Structured SQL data in the cloud, so staff can query it |
| e) Student login session | **AsyncStorage** | Ideal for small tokens stored on the phone |

### Internet down for one hour
- **Still work:** (b) favourites, (c) cart, (e) login session. They live on the phone.
- **Stop:** (a) menu, because it is loaded from the cloud, so a fresh menu cannot be fetched; and (d) confirmed orders, because they must reach the cloud for staff to see them.

### One change so fewer things stop
Change **(a) Menu → SQLite**. The app reads the menu from a local SQLite table; whenever the phone is online it refreshes that table from the cafe's cloud copy. Now the menu still opens during the outage (at worst it is one day old). Only **(d) confirmed orders** stop, and that is unavoidable: staff can't see an order that never left the phone. The student's cart stays saved in AsyncStorage, so the order can be placed when the internet returns.
