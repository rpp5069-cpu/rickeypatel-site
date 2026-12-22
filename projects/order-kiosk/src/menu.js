/**
 * Menu data for the kiosk: five categories with six items each,
 * the same layout as my Spring 2020 C#/WPF version. Prices are sample values.
 */
export const CATEGORIES = [
  { id: 'breakfast', name: 'Breakfast', items: [
    ['Egg & Cheese Sandwich', 3.49], ['Bacon, Egg & Cheese Bagel', 4.29], ['Sausage Breakfast Bowl', 4.99],
    ['Pancake Platter', 4.59], ['Breakfast Burrito', 4.79], ['Oatmeal Cup', 2.49]] },
  { id: 'drinks', name: 'Hot & Cold Drinks', items: [
    ['Hot Coffee', 1.79], ['Iced Coffee', 2.49], ['Hot Chocolate', 1.99],
    ['Iced Tea', 1.89], ['Fruit Smoothie', 3.99], ['Bottled Water', 1.29]] },
  { id: 'lunch', name: 'Lunch & Dinner', items: [
    ['Turkey Hoagie', 6.99], ['Italian Hoagie', 7.49], ['Chicken Quesadilla', 5.99],
    ['Cheeseburger', 5.49], ['Grilled Chicken Wrap', 6.29], ['Meatball Sub', 6.79]] },
  { id: 'soups', name: 'Soups & Sides', items: [
    ['Chicken Noodle Soup', 3.29], ['Tomato Soup', 2.99], ['Mac & Cheese', 3.49],
    ['French Fries', 2.29], ['Mozzarella Sticks', 3.79], ['Side Salad', 2.79]] },
  { id: 'salads', name: 'Salads & Bowls', items: [
    ['Garden Salad', 5.49], ['Chicken Caesar Salad', 6.49], ['Chef Salad', 6.29],
    ['Burrito Bowl', 6.99], ['Grain Bowl', 6.79], ['Greek Salad', 5.99]] },
].map(c => ({ ...c, items: c.items.map(([name, price], i) => ({ id: `${c.id}-${i + 1}`, name, price })) }));

export function findItem(id) {
  for (const c of CATEGORIES) { const it = c.items.find(i => i.id === id); if (it) return it; }
  return null;
}
