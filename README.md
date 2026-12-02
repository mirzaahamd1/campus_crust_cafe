# Campus Crust Cafe

CSI-513 Mobile Application Development — Assignment 1

## Run the app

This project uses Expo SDK 58, which requires Node.js 22.13 or newer.

```bash
npm install
npx expo start
```

Press `a` for Android, `i` for iOS, or `w` for web. The menu screen is `app/index.js`; the reusable card is `components/MenuCard.js`.

## Part B: Where Should the Cafe Keep Its Data?

### Q4. Know Your Databases

| Requirement | AsyncStorage (local)<br>[Official documentation](https://react-native-async-storage.github.io/async-storage/docs/usage/) | Expo SQLite (local)<br>[Official documentation](https://docs.expo.dev/versions/latest/sdk/sqlite/) | Supabase (cloud)<br>[Official documentation](https://supabase.com/docs/guides/database/overview) | Cloud Firestore (cloud)<br>[Official documentation](https://firebase.google.com/docs/firestore) |
|---|---|---|---|---|
| Storage structure | Persistent key-value string storage | Relational tables using SQL queries | Relational Postgres tables and rows | Document collections with nested objects |
| Type of data it handles best | Small preferences, flags, tokens | Structured records needing local queries | Structured shared business records | Flexible documents with nested data |
| Offline support | Fully available on-device offline | Fully available on-device offline | Requires manual offline caching | Built-in offline cache and sync |
| Ideal use case | Favourites, settings, saved sessions | Offline menus and carts | Shared orders and administration | Realtime multi-device order updates |
| Scalability | One device; small datasets | One device; larger datasets | Compute upgrades and read replicas | Automatic large-scale cloud replication |

AsyncStorage stores string values, so an app normally serializes objects with JSON. SQLite persists its database across app restarts. Supabase provides a hosted Postgres database. Firestore is a NoSQL document database whose mobile offline cache can serve reads and accept writes until connectivity returns.