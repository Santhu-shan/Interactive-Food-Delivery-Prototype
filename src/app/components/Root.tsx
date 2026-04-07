import { Outlet } from 'react-router';
import { CartProvider } from '../contexts/CartContext';

export function Root() {
  return (
    <CartProvider>
      <div className="w-full h-screen bg-white overflow-hidden flex items-center justify-center">
        <div className="w-full max-w-[390px] h-full bg-white shadow-2xl relative overflow-hidden">
          <Outlet />
        </div>
      </div>
    </CartProvider>
  );
}
