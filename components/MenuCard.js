import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../constants/theme';

// One food card. Props: name, price, details (optional), onPress.
export default function MenuCard({ name, price, details, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      {/* if details was not passed, show a fallback text */}
      <Text style={styles.details}>{details ? details : 'No details yet'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 16,
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
    marginBottom: 12,
  },
  cardPressed: {
    borderColor: colors.accent,
    opacity: 0.85,
  },
  name: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  price: {
    color: colors.accent,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 4,
    textAlign: 'center',
  },
  details: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 6,
    textAlign: 'center',
  },
});
