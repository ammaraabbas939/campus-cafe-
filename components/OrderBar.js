import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';

// Bottom bar: shows "Items" and "Total" and the Clear Order button.
// It only displays what the screen gives it; the state lives in app/index.js.
export default function OrderBar({ itemCount, total, onClear }) {
  return (
    <View style={styles.bar}>
      <View>
        <Text style={styles.line}>Items: {itemCount}</Text>
        <Text style={styles.total}>Total: Rs. {total}</Text>
      </View>
      <Pressable
        onPress={onClear}
        style={({ pressed }) => [styles.button, pressed && { opacity: 0.8 }]}
      >
        <Text style={styles.buttonText}>Clear Order</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  line: {
    color: colors.muted,
    fontSize: 14,
  },
  total: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
    marginTop: 2,
  },
  button: {
    backgroundColor: colors.danger,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});
