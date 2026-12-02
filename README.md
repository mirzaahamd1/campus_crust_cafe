# Campus Crust Cafe

CSI-513 Mobile Application Development — Assignment 1

## Run the app

This project uses Expo SDK 58, which requires Node.js 22.13 or newer.

```bash
npm install
npx expo start
```

Press `a` for Android, `i` for iOS, or `w` for web. The menu screen is `app/index.js`; the reusable card is `components/MenuCard.js`.

See `SUBMISSION.md` for the GitHub/hard-copy checklist, `VIVA-NOTES.md` for a short code explanation, and `screenshots/README.md` for the captured output states.

## Part B: Where Should the Cafe Keep Its Data?

### Q4. Know Your Databases

| Requirement | AsyncStorage (local)<br>[Official documentation](https://github.com/react-native-async-storage/async-storage#readme) | Expo SQLite (local)<br>[Official documentation](https://docs.expo.dev/versions/latest/sdk/sqlite/) | Supabase (cloud)<br>[Official documentation](https://supabase.com/docs/guides/database/overview) | Cloud Firestore (cloud)<br>[Official documentation](https://firebase.google.com/docs/firestore) |
|---|---|---|---|---|
| Storage structure | Persistent key-value string storage | Relational tables using SQL queries | Relational Postgres tables and rows | Document collections with nested objects |
| Type of data it handles best | Small preferences, flags, identifiers | Structured records needing local queries | Structured shared business records | Flexible documents with nested data |
| Offline support | Fully available on-device offline | Fully available on-device offline | Requires manual offline caching | Built-in offline cache and sync |
| Ideal use case | Favourites, settings, saved sessions | Offline menus and carts | Shared orders and administration | Realtime multi-device order updates |
| Scalability | One device; small datasets | One device; larger datasets | Compute upgrades and read replicas | Automatic large-scale cloud replication |

AsyncStorage stores string values, so an app normally serializes objects with JSON. SQLite persists its database across app restarts. Supabase provides a hosted Postgres database. Firestore is a NoSQL document database whose mobile offline cache can serve reads and accept writes until connectivity returns.

### Q5. Decide for the Cafe

| Data | Initial choice | Reason based on the Q4 table |
|---|---|---|
| a) Menu and prices, changed daily by the owner | **Supabase** | Its **relational Postgres tables and rows** suit structured menu records. A central cloud table lets the owner change a price once and every online student read the same value. |
| b) Student's favourite items, kept on the phone | **AsyncStorage** | Favourites are a **small dataset on one device**. AsyncStorage is **fully available on-device offline**, so favourites remain available without internet. |
| c) Cart before the order is placed | **SQLite** | Cart lines are **structured records needing local queries**, such as item ID, quantity and price. SQLite is also **fully available on-device offline**, and the temporary cart survives an app restart. |
| d) Confirmed orders that cafe staff must see | **Supabase** | Orders are **structured shared business records**. One central Postgres database gives students and staff the same order records, with **compute upgrades and read replicas** as usage grows. |
| e) Student's login session | **AsyncStorage** | A saved session is a small value suited to **persistent key-value string storage**. Its **fully available on-device offline** support lets the app restore an existing session without a network call. |

For production, sensitive session tokens should be protected with platform secure storage, such as Expo SecureStore, rather than stored as plain text. AsyncStorage is selected here because the question limits the choices to these four databases.

#### If the internet is down for one hour

| Data | Result in the initial design | Explanation |
|---|---|---|
| a) Menu and prices | **Stops for a fresh load or update** | The app cannot fetch the owner's latest Supabase data. A screen already open may remain visible, but it cannot refresh. |
| b) Favourites | **Works** | The values are already on the phone. |
| c) Cart | **Works** | SQLite reads and writes locally, including after restarting the app. |
| d) Confirmed orders | **Stops** | New orders cannot reach Supabase, so staff cannot see them. |
| e) Login session | **Existing session works; new login stops** | A saved session can be read locally, but authentication and token refresh that require the network cannot complete. |

Thus, **b, c and restoration of an existing session in e still work**. Fresh menu loading in **a**, order submission and staff visibility in **d**, and a new network login in **e** stop.

#### One change that reduces the outage impact

Change **d) confirmed orders from Supabase to Cloud Firestore**. Firestore's **built-in offline cache and sync** lets the app save order writes locally while offline and synchronize them when the connection returns. This means order capture can continue instead of stopping. Staff still cannot see those orders until synchronization occurs, so the app should show them as **pending sync**, not staff-confirmed. After this change, only the fresh menu load and network-dependent login remain blocked; favourites, the SQLite cart, existing-session restoration and offline order capture continue.