import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HeroBanner from '../components/HeroBanner';
import MenuCard from '../components/MenuCard';
import OrderBar from '../components/OrderBar';
import { menu } from '../data/menu';
import { colors } from '../constants/theme';

const CAFE_NAME = 'Campus Cafe';

export default function HomeScreen() {
  // Q3: the order lives in two state variables on this screen
  const [itemCount, setItemCount] = useState(0);
  const [total, setTotal] = useState(0);

  // called when a card is tapped: add one item and its price
  const handleAddItem = (item) => {
    setItemCount(itemCount + 1);
    setTotal(total + item.price);
  };

  // Clear Order button: put both back to zero
  const handleClear = () => {
    setItemCount(0);
    setTotal(0);
  };

  // Everything above the cards: hero video + item count (Q1)
  const header = (
    <View>
      <HeroBanner cafeName={CAFE_NAME} />
      <Text style={styles.count}>{menu.length} items on the menu</Text>
      <Text style={styles.hint}>Tap a card to add it to your order</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <View style={styles.container}>
        <FlatList
          data={menu}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={header}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
          renderItem={({ item }) => (
            <MenuCard
              name={item.name}
              price={item.price}
              details={item.details}
              onPress={() => handleAddItem(item)}
            />
          )}
        />
        <OrderBar itemCount={itemCount} total={total} onClear={handleClear} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  // keeps the layout nice on a wide web browser too
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },
  listContent: {
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
    paddingBottom: 18,
  },
  count: {
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
    textAlign: 'center',
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 20,
  },
  hint: {
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
    textAlign: 'center',
    color: colors.muted,
    fontSize: 14,
    marginTop: 2,
    marginBottom: 14,
  },
  empty: {
    color: colors.muted,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 30,
  },
});
