# Short Code Walkthrough

## `app/index.js`

- `MENU_ITEMS` is an array of five objects. Every object has an `id`, `name` and numeric `price`; only some objects have `details`.
- `useState(0)` creates the `itemCount` and `total` state variables. State belongs to the screen, as required.
- `handleAddToOrder(item)` uses functional state updates: it adds one to the count and adds that item's price to the total. Functional updates use the latest state even when taps happen close together.
- `handleClear()` sets both state variables back to zero.
- `FlatList` receives `MENU_ITEMS` through `data`. `keyExtractor` returns each item's `id`, and `renderItem` creates one `MenuCard` per row.
- The heading uses `MENU_ITEMS.length`, so it changes automatically if the array changes.
- `ListEmptyComponent` displays **No items found** when the array has no rows.
- Each row receives `handleItemPress` through the `onPress` prop. That function calls `handleAddToOrder(item)` for the row that was tapped.
- `ListFooterComponent` places the order summary and Clear Order button below the list. React Native re-renders the text whenever either state value changes.
- `StyleSheet.create` defines the screen styles.

## `components/MenuCard.js`

- The component receives `name`, `price`, `details` and `onPress` as props.
- `details || 'No details yet'` displays the fallback when `details` is `undefined`, `null` or an empty string.
- The price is rendered as `Rs. {price}`, producing output such as **Rs. 220**.
- The card is a `Pressable`, so a tap calls `handlePress`. That function calls the `onPress` function supplied by the screen.
- The pressed style gives visual feedback. The card's border, padding and other styles come from `StyleSheet.create`.

## Why these Part B choices?

- AsyncStorage is appropriate for small phone-only values such as favourites and a saved session, but not for large shared records.
- SQLite supplies a persistent relational database on the phone, which suits structured cart rows and offline access.
- Supabase supplies shared hosted Postgres tables, which suit owner-managed menu data and staff-visible orders.
- Firestore is the outage improvement for orders because its mobile offline cache accepts local writes and synchronizes them after reconnection. Staff visibility is still delayed until that synchronization.