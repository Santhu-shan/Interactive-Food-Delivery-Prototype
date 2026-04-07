import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { useCart } from '../contexts/CartContext';
import { useEffect } from 'react';

export function OrderConfirmationScreen() {
  const navigate = useNavigate();
  const { items, getTotalPrice, clearCart } = useCart();

  const totalPrice = getTotalPrice();
  const deliveryFee = 2.99;
  const finalTotal = totalPrice + deliveryFee;

  useEffect(() => {
    clearCart();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full flex flex-col items-center justify-center bg-white px-5"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4 }}
          className="text-5xl"
        >
          ✓
        </motion.div>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-3xl text-[#333333] mb-3 text-center"
      >
        Order Placed!
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-gray-500 text-center mb-8"
      >
        Your order has been confirmed and will be delivered soon
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="w-full bg-gray-50 rounded-2xl p-6 mb-8"
      >
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
          <span className="text-gray-600">Order Number</span>
          <span className="text-[#333333]">#QB{Math.floor(Math.random() * 90000) + 10000}</span>
        </div>
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
          <span className="text-gray-600">Estimated Delivery</span>
          <span className="text-[#FF6B00]">20-30 minutes</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Total Amount</span>
          <span className="text-xl text-[#333333]">${finalTotal.toFixed(2)}</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="w-full bg-[#FF6B00]/10 rounded-2xl p-4 flex items-center gap-3 mb-8"
      >
        <div className="text-3xl">🚚</div>
        <div className="flex-1">
          <p className="text-[#333333] mb-1">Track your order</p>
          <p className="text-sm text-gray-600">
            Your delivery is on its way
          </p>
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => navigate('/home')}
        className="w-full bg-[#FF6B00] text-white py-4 rounded-full mb-3"
      >
        Back to Home
      </motion.button>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-white border-2 border-[#FF6B00] text-[#FF6B00] py-4 rounded-full"
      >
        Track Order
      </motion.button>
    </motion.div>
  );
}
