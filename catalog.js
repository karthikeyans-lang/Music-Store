export const products = [
  { id: 'strat', name: 'Squier Stratocaster', type: 'Guitars', detail: 'Electric guitar · 2019', price: 9800, condition: 'Very good', note: 'A bright, versatile classic.', color: '#e8b964', kind: 'guitar', badge: 'A CROWD FAVOURITE' },
  { id: 'keys', name: 'Casio CT-S300', type: 'Keys', detail: '61-key keyboard · 2021', price: 7200, condition: 'Like new', note: 'Little keys, big possibilities.', color: '#a7b9a5', kind: 'keyboard', badge: 'READY TO PLAY' },
  { id: 'acoustic', name: 'Yamaha F310', type: 'Guitars', detail: 'Acoustic guitar · 2018', price: 6500, condition: 'Good', note: 'Warm tones for slow Sundays.', color: '#d5a078', kind: 'acoustic', badge: 'A SOFT SPOT' },
  { id: 'uke', name: 'Kala Soprano Uke', type: 'Other', detail: 'Soprano ukulele · 2022', price: 2900, condition: 'Very good', note: 'Small enough to take anywhere.', color: '#e3ae74', kind: 'ukulele', badge: 'SUNSHINE INCLUDED' },
  { id: 'drums', name: 'Alesis Nitro Mesh', type: 'Other', detail: 'Electronic drum kit · 2020', price: 24500, condition: 'Good', note: 'For the drummer in the family.', color: '#b9a8cc', kind: 'drums', badge: 'MAKE SOME NOISE' },
  { id: 'violin', name: 'Stentor Student II', type: 'Other', detail: '4/4 violin · 2019', price: 5400, condition: 'Very good', note: 'A lovely place to begin.', color: '#cc8570', kind: 'violin', badge: 'NEW CHAPTER' }
];

export function filterProducts(items, category = 'All', query = '') {
  const normalizedQuery = query.trim().toLowerCase();
  return items.filter((product) => {
    const categoryMatches = category === 'All' || product.type === category;
    const queryMatches = !normalizedQuery || `${product.name} ${product.type} ${product.detail} ${product.note}`.toLowerCase().includes(normalizedQuery);
    return categoryMatches && queryMatches;
  });
}

export function formatPrice(price) {
  return `₹${new Intl.NumberFormat('en-IN').format(price)}`;
}
