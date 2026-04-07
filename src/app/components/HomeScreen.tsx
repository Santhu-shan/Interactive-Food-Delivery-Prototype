import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Search, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const categories = [
  { id: 'pizza', name: 'Pizza', emoji: '🍕' },
  { id: 'burger', name: 'Burgers', emoji: '🍔' },
  { id: 'drinks', name: 'Drinks', emoji: '🥤' },
];

const restaurants = [
  {
    id: '1',
    name: 'Pizza Paradise',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1616141215340-34b0e7c661c8?w=400',
    cuisine: 'Italian',
    deliveryTime: '20-30 min',
  },
  {
    id: '2',
    name: 'Burger House',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1664988851353-10e4c865b35f?w=400',
    cuisine: 'American',
    deliveryTime: '25-35 min',
  },
  {
    id: '3',
    name: 'The Gourmet Spot',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1613274554329-70f997f5789f?w=400',
    cuisine: 'Fine Dining',
    deliveryTime: '30-40 min',
  },
];

export function HomeScreen() {
  const navigate = useNavigate();
  const { getTotalItems } = useCart();
  const cartCount = getTotalItems();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full flex flex-col bg-white"
    >
      {/* Header */}
      <div className="px-5 pt-12 pb-4 bg-[#FF6B00]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-white/80 text-sm">Deliver to</p>
            <p className="text-white">📍 Current Location</p>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/cart')}
            className="relative bg-white/20 p-3 rounded-full"
          >
            <ShoppingCart className="w-6 h-6 text-white" />
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-white text-[#FF6B00] text-xs w-5 h-5 rounded-full flex items-center justify-center"
              >
                {cartCount}
              </motion.span>
            )}
          </motion.button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search for restaurants or food..."
            className="w-full pl-12 pr-4 py-3 rounded-full bg-white text-[#333333] placeholder-gray-400"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 py-6">
        {/* Categories */}
        <h3 className="text-[#333333] mb-3">Categories</h3>
        <div className="flex gap-3 mb-6">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileTap={{ scale: 0.95 }}
              className="flex-1 bg-gray-50 rounded-2xl p-4 flex flex-col items-center gap-2"
            >
              <span className="text-3xl">{category.emoji}</span>
              <span className="text-sm text-[#333333]">{category.name}</span>
            </motion.button>
          ))}
        </div>

        {/* Restaurants */}
        <h3 className="text-[#333333] mb-3">Popular Restaurants</h3>
        <div className="space-y-4 pb-6">
          {restaurants.map((restaurant, index) => (
            <motion.div
              key={restaurant.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/restaurant/${restaurant.id}`)}
              className="bg-white rounded-2xl overflow-hidden shadow-md cursor-pointer"
            >
              <img
                src={restaurant.image}
                alt={restaurant.name}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-[#333333]">{restaurant.name}</h4>
                  <div className="flex items-center gap-1 bg-[#FF6B00]/10 px-2 py-1 rounded-full">
                    <span className="text-sm text-[#FF6B00]">⭐</span>
                    <span className="text-sm text-[#FF6B00]">{restaurant.rating}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{restaurant.cuisine}</span>
                  <span>🕐 {restaurant.deliveryTime}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
