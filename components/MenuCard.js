import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function MenuCard({ name, price, details, onPress }) {
  const handlePress = () => {
    if (onPress) {
      onPress();
    }
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Add ${name} to order`}
      onPress={handlePress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.topRow}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.price}>Rs. {price}</Text>
      </View>
      <Text style={[styles.details, !details && styles.noDetails]}>
        {details || 'No details yet'}
      </Text>
      <Text style={styles.addHint}>Tap to add to order</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    padding: 16,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#dcd7cf',
    borderRadius: 14,
  },
  cardPressed: {
    backgroundColor: '#edf4f1',
    borderColor: '#2f6b5b',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  name: {
    flex: 1,
    color: '#202925',
    fontSize: 18,
    fontWeight: '700',
  },
  price: {
    color: '#173f35',
    fontSize: 18,
    fontWeight: '800',
  },
  details: {
    marginTop: 8,
    color: '#5f6b67',
    fontSize: 14,
    lineHeight: 20,
  },
  noDetails: {
    color: '#8a928f',
    fontStyle: 'italic',
  },
  addHint: {
    marginTop: 12,
    color: '#b3542c',
    fontSize: 13,
    fontWeight: '700',
  },
});