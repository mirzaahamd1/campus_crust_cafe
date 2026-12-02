import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MenuCard from '../components/MenuCard';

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
    <MenuCard name={item.name} price={item.price} details={item.details} />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={MENU_ITEMS}
        keyExtractor={(item) => item.id}
        renderItem={renderMenuItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.eyebrow}>FRESH FOOD, FAIR PRICES</Text>
            <Text style={styles.cafeName}>Campus Crust Cafe</Text>
            <Text style={styles.menuCount}>
              {MENU_ITEMS.length} items on the menu
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No items found</Text>
            <Text style={styles.emptyHint}>Please check the menu again later.</Text>
          </View>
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
    paddingTop: 8,
  },
  eyebrow: {
    color: '#b3542c',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.4,
    marginBottom: 6,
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
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 36,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#b8c0bb',
    borderRadius: 14,
  },
  emptyText: {
    color: '#42504a',
    fontSize: 18,
    fontWeight: '700',
  },
  emptyHint: {
    marginTop: 6,
    color: '#738079',
    fontSize: 14,
    textAlign: 'center',
  },
});