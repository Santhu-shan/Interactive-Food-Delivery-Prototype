import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export function CartScreen() {
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem, getTotalPrice } = useCart();

  const totalPrice = getTotalPrice();

  if (items.length === 0) {
    return (
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="w-full h-full flex flex-col bg-white"
      >
        <div className="px-5 pt-12 pb-6 border-b border-gray-100">
          <div className="flex items-center gap-4">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/home')}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <ArrowLeft className="w-6 h-6 text-[#333333]" />
            </motion.button>
            <h2 className="text-2xl text-[#333333]">Cart</h2>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-5">
          <div className="text-6xl mb-4">🛒</div>
          <h3 className="text-xl text-[#333333] mb-2">Your cart is empty</h3>
          <p className="text-gray-500 text-center mb-6">
            Add some delicious food to get started
          </p>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/home')}
            className="bg-[#FF6B00] text-white px-8 py-3 rounded-full"
          >
            Browse Restaurants
          </motion.button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'tween', duration: 0.3 }}
      className="w-full h-full flex flex-col bg-white"
    >
      {/* Header */}
      <div className="px-5 pt-12 pb-6 border-b border-gray-100">
        <div className="flex items-center gap-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/home')}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <ArrowLeft className="w-6 h-6 text-[#333333]" />
          </motion.button>
          <h2 className="text-2xl text-[#333333]">Cart</h2>
        </div>
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto px-5 py-6">
        <div className="space-y-4">
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex gap-4 bg-white rounded-2xl overflow-hidden shadow-md p-3"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-xl"
              />
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-[#333333]">{item.name}</h4>
                    <p className="text-[#FF6B00] mt-1">${item.price.toFixed(2)}</p>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 p-1"
                  >
                    <Trash2 className="w-5 h-5" />
                  </motion.button>
                </div>
                <div className="flex items-center gap-3">
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="bg-gray-100 p-1.5 rounded-full"
                  >
                    <Minus className="w-4 h-4 text-[#333333]" />
                  </motion.button>
                  <span className="text-[#333333] min-w-[24px] text-center">
                    {item.quantity}
                  </span>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="bg-[#FF6B00] p-1.5 rounded-full"
                  >
                    <Plus className="w-4 h-4 text-white" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-6 border-t border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[#333333]">Total</span>
          <span className="text-2xl text-[#333333]">${totalPrice.toFixed(2)}</span>
        </div>
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/checkout')}
          className="w-full bg-[#FF6B00] text-white py-4 rounded-full"
        >
          Checkout
        </motion.button>
      </div>
    </motion.div>
  );
}
