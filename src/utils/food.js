// Picks a food emoji for items/categories that have no image yet (images always win when the server sends one).
const MAP = [
  [/burger|zinger|patty|smash/i, '🍔'], [/pizza|fajita/i, '🍕'], [/roll|shawarma|wrap|paratha|pita|kebab|kabab|tikka/i, '🌯'],
  [/fries|side|chips|wedges/i, '🍟'], [/nugget|chicken|wing|broast|fried|bbq|grill/i, '🍗'], [/drink|cola|juice|shake|soda|beverage|lassi|water/i, '🥤'],
  [/coffee|chai|tea/i, '☕'], [/cake|sweet|dessert|ice|mithai|brownie|kulfi/i, '🍰'], [/biryani|rice|pulao|karahi|curry|handi/i, '🍛'],
  [/pasta|noodle|chow/i, '🍝'], [/sandwich|club|sub/i, '🥪'], [/salad/i, '🥗'], [/breakfast|egg|omelette/i, '🍳'],
];
export const foodEmoji = (...names) => {
  const s = names.filter(Boolean).join(' ');
  return MAP.find(([re]) => re.test(s))?.[1] || '🍽️';
};
