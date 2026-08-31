export const CATEGORIES = [
  { id: '1', name: 'Electronics', icon: '💻' },
  { id: '2', name: 'Clothing', icon: '👕' },
  { id: '3', name: 'Home & Garden', icon: '🏡' },
  { id: '4', name: 'Sports', icon: '⚽' },
  { id: '5', name: 'Books', icon: '📚' },
  { id: '6', name: 'Beauty', icon: '💄' },
];

export const PRODUCTS = [
  { id: '1', name: 'Wireless Headphones', price: 79.99, category: '1', rating: 4.5, reviews: 128, description: 'Premium sound quality with noise cancellation and 20h battery life.', emoji: '🎧' },
  { id: '2', name: 'Smart Watch', price: 149.99, category: '1', rating: 4.7, reviews: 256, description: 'Track your fitness, receive notifications and monitor your health.', emoji: '⌚' },
  { id: '3', name: 'Bluetooth Speaker', price: 49.99, category: '1', rating: 4.3, reviews: 89, description: 'Portable waterproof speaker with 360° sound and 12h playtime.', emoji: '🔊' },
  { id: '4', name: 'Laptop Stand', price: 34.99, category: '1', rating: 4.6, reviews: 203, description: 'Ergonomic aluminum stand compatible with all laptops.', emoji: '💻' },
  { id: '5', name: 'Classic T-Shirt', price: 19.99, category: '2', rating: 4.2, reviews: 67, description: '100% organic cotton, available in 8 colors.', emoji: '👕' },
  { id: '6', name: 'Denim Jacket', price: 59.99, category: '2', rating: 4.4, reviews: 112, description: 'Timeless style for every season.', emoji: '🧥' },
  { id: '7', name: 'Running Shoes', price: 89.99, category: '4', rating: 4.8, reviews: 345, description: 'Lightweight and breathable for maximum performance.', emoji: '👟' },
  { id: '8', name: 'Yoga Mat', price: 29.99, category: '4', rating: 4.5, reviews: 178, description: 'Non-slip eco-friendly mat, 6mm thick.', emoji: '🧘' },
  { id: '9', name: 'Indoor Plant', price: 24.99, category: '3', rating: 4.6, reviews: 92, description: 'Easy care succulent, perfect for home or office.', emoji: '🌿' },
  { id: '10', name: 'Scented Candle', price: 18.99, category: '3', rating: 4.7, reviews: 215, description: 'Hand-poured soy wax with lavender & vanilla scent.', emoji: '🕯️' },
  { id: '11', name: 'Novel Collection', price: 39.99, category: '5', rating: 4.9, reviews: 421, description: 'Set of 5 bestselling contemporary novels.', emoji: '📖' },
  { id: '12', name: 'Face Serum', price: 44.99, category: '6', rating: 4.6, reviews: 187, description: 'Hyaluronic acid & vitamin C for glowing skin.', emoji: '✨' },
];

export const getFeaturedProducts = () => PRODUCTS.filter((_, i) => i < 6);
export const getProductsByCategory = (categoryId) => PRODUCTS.filter((p) => p.category === categoryId);
export const getProductById = (id) => PRODUCTS.find((p) => p.id === id);
