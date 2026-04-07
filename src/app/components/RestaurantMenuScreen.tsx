import { useNavigate, useParams } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useState } from 'react';

const restaurantData: Record<string, any> = {
  '1': {
    name: 'Pizza Paradise',
    image: 'https://images.unsplash.com/photo-1616141215340-34b0e7c661c8?w=400',
    items: [
      {
        id: 'pizza-1',
        name: 'Margherita Pizza',
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1727198826083-6693684e4fc1?w=400',
        description: 'Classic tomato, mozzarella, and basil',
      },
      {
        id: 'pizza-2',
        name: 'Pepperoni Pizza',
        price: 14.99,
        image: 'https://images.unsplash.com/photo-1616141215340-34b0e7c661c8?w=400',
        description: 'Loaded with pepperoni and cheese',
      },
      {
        id: 'pizza-3',
        name: 'Veggie Supreme',
        price: 13.99,
        image: 'https://images.unsplash.com/photo-1651978595428-ce1c3b3cc493?w=400',
        description: 'Fresh vegetables and herbs',
      },
    ],
  },
  '2': {
    name: 'Burger House',
    image: 'https://images.unsplash.com/photo-1664988851353-10e4c865b35f?w=400',
    items: [
      {
        id: 'burger-1',
        name: 'Classic Burger',
        price: 10.99,
        image: 'https://images.unsplash.com/photo-1664988851353-10e4c865b35f?w=400',
        description: 'Juicy beef patty with all the fixings',
      },
      {
        id: 'burger-2',
        name: 'Cheese Burger',
        price: 11.99,
        image: 'https://images.unsplash.com/photo-1664988851279-2bb634e8b7c3?w=400',
        description: 'Double cheese and beef patty',
      },
      {
        id: 'burger-3',
        name: 'Bacon Burger',
        price: 13.99,
        image: 'https://images.unsplash.com/photo-1709722369654-36e3e27d7193?w=400',
        description: 'Crispy bacon and cheese',
      },
    ],
  },
  '3': {
    name: 'The Gourmet Spot',
    image: 'https://images.unsplash.com/photo-1613274554329-70f997f5789f?w=400',
    items: [
      {
        id: 'gourmet-1',
        name: 'Truffle Pasta',
        price: 18.99,
        image: 'https://images.unsplash.com/photo-1651978595428-ce1c3b3cc493?w=400',
        description: 'Handmade pasta with truffle oil',
      },
      {
        id: 'gourmet-2',
        name: 'Grilled Salmon',
        price: 22.99,
        image: 'https://images.unsplash.com/photo-1616141215340-34b0e7c661c8?w=400',
        description: 'Fresh Atlantic salmon',
      },
      {
        id: 'gourmet-3',
        name: 'Ribeye Steak',
        price: 28.99,
        image: 'https://images.unsplash.com/photo-1727198826083-6693684e4fc1?w=400',
        description: 'Premium aged beef',
      },
    ],
  },
};

export function RestaurantMenuScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addItem, getTotalItems } = useCart();
  const [addedItems, setAddedItems] = useState<Set<string>>(new Set());

  const restaurant = restaurantData[id || '1'];
  const cartCount = getTotalItems();

  const handleAddItem = (item: any) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      restaurantId: id || '1',
    });

    setAddedItems((prev) => new Set(prev).add(item.id));
    setTimeout(() => {
      setAddedItems((prev) => {
        const newSet = new Set(prev);
        newSet.delete(item.id);
        return newSet;
      });
    }, 500);
  };

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'tween', duration: 0.3 }}
      className="w-full h-full flex flex-col bg-white"
    >
      {/* Header with Image */}
      <div className="relative h-48">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent">
          <div className="flex items-center justify-between px-5 pt-12">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/home')}
              className="bg-white/90 p-2 rounded-full"
            >
              <ArrowLeft className="w-6 h-6 text-[#333333]" />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/cart')}
              className="relative bg-white/90 p-2 rounded-full"
            >
              <ShoppingCart className="w-6 h-6 text-[#333333]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#FF6B00] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </motion.button>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-5 -mb-1">
          <h2 className="text-2xl text-[#333333]">{restaurant.name}</h2>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto px-5 pt-4 pb-6">
        <h3 className="text-[#333333] mb-4">Menu</h3>
        <div className="space-y-4">
          {restaurant.items.map((item: any, index: number) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-4 bg-white rounded-2xl overflow-hidden shadow-md p-3"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-xl"
              />
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-[#333333] mb-1">{item.name}</h4>
                  <p className="text-sm text-gray-500 mb-2">{item.description}</p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#FF6B00]">${item.price.toFixed(2)}</span>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleAddItem(item)}
                    className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
                      addedItems.has(item.id)
                        ? 'bg-green-500 text-white'
                        : 'bg-[#FF6B00] text-white'
                    }`}
                  >
                    {addedItems.has(item.id) ? '✓ Added' : 'Add'}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
