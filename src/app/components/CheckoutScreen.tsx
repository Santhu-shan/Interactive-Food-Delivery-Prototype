import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, CreditCard, Wallet } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useState } from 'react';

export function CheckoutScreen() {
  const navigate = useNavigate();
  const { getTotalPrice, clearCart } = useCart();
  const [selectedPayment, setSelectedPayment] = useState<'card' | 'cash'>('card');

  const totalPrice = getTotalPrice();
  const deliveryFee = 2.99;
  const finalTotal = totalPrice + deliveryFee;

  const handlePlaceOrder = () => {
    navigate('/confirmation');
  };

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
            onClick={() => navigate('/cart')}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <ArrowLeft className="w-6 h-6 text-[#333333]" />
          </motion.button>
          <h2 className="text-2xl text-[#333333]">Checkout</h2>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 py-6">
        {/* Delivery Address */}
        <div className="mb-6">
          <h3 className="text-[#333333] mb-3">Delivery Address</h3>
          <motion.div
            whileTap={{ scale: 0.98 }}
            className="bg-gray-50 rounded-2xl p-4 flex items-start gap-3 cursor-pointer"
          >
            <div className="bg-[#FF6B00]/10 p-2 rounded-full">
              <MapPin className="w-5 h-5 text-[#FF6B00]" />
            </div>
            <div className="flex-1">
              <p className="text-[#333333] mb-1">Home</p>
              <p className="text-sm text-gray-500">
                123 Main Street, Apt 4B
                <br />
                New York, NY 10001
              </p>
            </div>
            <button className="text-[#FF6B00] text-sm">Change</button>
          </motion.div>
        </div>

        {/* Payment Method */}
        <div className="mb-6">
          <h3 className="text-[#333333] mb-3">Payment Method</h3>
          <div className="space-y-3">
            <motion.div
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedPayment('card')}
              className={`rounded-2xl p-4 flex items-center gap-3 cursor-pointer transition-colors ${
                selectedPayment === 'card'
                  ? 'bg-[#FF6B00]/10 border-2 border-[#FF6B00]'
                  : 'bg-gray-50 border-2 border-transparent'
              }`}
            >
              <div
                className={`p-2 rounded-full ${
                  selectedPayment === 'card' ? 'bg-[#FF6B00]/20' : 'bg-white'
                }`}
              >
                <CreditCard
                  className={`w-5 h-5 ${
                    selectedPayment === 'card' ? 'text-[#FF6B00]' : 'text-gray-400'
                  }`}
                />
              </div>
              <div className="flex-1">
                <p className="text-[#333333]">Credit Card</p>
                <p className="text-sm text-gray-500">**** **** **** 4242</p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedPayment === 'card'
                    ? 'border-[#FF6B00]'
                    : 'border-gray-300'
                }`}
              >
                {selectedPayment === 'card' && (
                  <div className="w-3 h-3 rounded-full bg-[#FF6B00]"></div>
                )}
              </div>
            </motion.div>

            <motion.div
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedPayment('cash')}
              className={`rounded-2xl p-4 flex items-center gap-3 cursor-pointer transition-colors ${
                selectedPayment === 'cash'
                  ? 'bg-[#FF6B00]/10 border-2 border-[#FF6B00]'
                  : 'bg-gray-50 border-2 border-transparent'
              }`}
            >
              <div
                className={`p-2 rounded-full ${
                  selectedPayment === 'cash' ? 'bg-[#FF6B00]/20' : 'bg-white'
                }`}
              >
                <Wallet
                  className={`w-5 h-5 ${
                    selectedPayment === 'cash' ? 'text-[#FF6B00]' : 'text-gray-400'
                  }`}
                />
              </div>
              <div className="flex-1">
                <p className="text-[#333333]">Cash on Delivery</p>
                <p className="text-sm text-gray-500">Pay when you receive</p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedPayment === 'cash'
                    ? 'border-[#FF6B00]'
                    : 'border-gray-300'
                }`}
              >
                {selectedPayment === 'cash' && (
                  <div className="w-3 h-3 rounded-full bg-[#FF6B00]"></div>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <h3 className="text-[#333333] mb-3">Order Summary</h3>
          <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-gray-600">
              <span>Delivery Fee</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-200 pt-3 flex items-center justify-between">
              <span className="text-[#333333]">Total</span>
              <span className="text-xl text-[#333333]">${finalTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-6 border-t border-gray-100">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handlePlaceOrder}
          className="w-full bg-[#FF6B00] text-white py-4 rounded-full"
        >
          Place Order • ${finalTotal.toFixed(2)}
        </motion.button>
      </div>
    </motion.div>
  );
}
