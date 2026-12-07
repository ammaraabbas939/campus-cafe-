// The cafe menu. Each item has an id, a name and a price.
// "details" is optional: Chicken Pizza and Club Sandwich have none on purpose,
// so the card shows "No details yet" (Q2 requirement).
//
// TO TEST THE EMPTY LIST (Q1): change `export const menu = [ ... ]` to `export const menu = [];`
// take a screenshot, then put the items back.
export const menu = [
  {
    id: '1',
    name: 'Chicken Burger 🍔',
    price: 250,
    details: 'Crispy fried chicken, lettuce, tomato and creamy sauce',
  },
  {
    id: '2',
    name: 'French Fries 🍟',
    price: 150,
    details: 'Golden salted fries, served hot',
  },
  {
    id: '3',
    name: 'Chicken Pizza 🍕',
    price: 300,
  },
  {
    id: '4',
    name: 'Cold Coffee 🥤',
    price: 180,
    details: 'Chilled coffee with milk and ice',
  },
  {
    id: '5',
    name: 'Club Sandwich 🥪',
    price: 300,
  },
];
