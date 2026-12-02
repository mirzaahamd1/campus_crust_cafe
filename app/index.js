import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MENU_ITEMS = [
  {
    id: '1',
    name: 'Chicken Biryani',
    price: 220,
    details: 'Basmati rice, chicken and raita',
  },
  {
    id: '2',
    name: 'Beef Burger',
    price: 250,
  },
  {
    id: '3',
    name: 'Vegetable Samosa',
    price: 60,
    details: 'Two crisp samosas with chutney',
  },
  {
    id: '4',
    name: 'Mint Margarita',
    price: 120,
  },
  {
    id: '5',
    name: 'Chicken Sandwich',
    price: 180,
    details: 'Grilled chicken, lettuce and garlic sauce',
  },
];

export default function HomeScreen() {
  const renderMenuItem = ({ item }) => (
    <View style={styles.menuRow}>
      <Text style={styles.itemName}>{item.name}</Text>
      <Text style={styles.itemPrice}>Rs. {item.price}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={MENU_ITEMS}
        keyExtractor={(item) => item.id}
        renderItem={renderMenuItem}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.cafeName}>Campus Crust Cafe</Text>
            <Text style={styles.menuCount}>
              {MENU_ITEMS.length} items on the menu
            </Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>No items found</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f6f3ee',
  },
  listContent: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    padding: 20,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 20,
  },
  cafeName: {
    color: '#173f35',
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
  },
  menuCount: {
    color: '#5f6b67',
    fontSize: 16,
  },
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#d9ddd9',
  },
  itemName: {
    flex: 1,
    color: '#202925',
    fontSize: 17,
    fontWeight: '600',
  },
  itemPrice: {
    color: '#173f35',
    fontSize: 17,
    fontWeight: '700',
  },
  emptyText: {
    paddingVertical: 32,
    color: '#5f6b67',
    fontSize: 17,
    textAlign: 'center',
  },
});