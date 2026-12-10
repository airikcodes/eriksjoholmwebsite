import { type ReactNode } from 'react';
import CartProvider from '@/components/CartProvider';
import CartDrawer from '@/components/CartDrawer';
import { getCartData } from '@/app/actions/cart';

export default async function ShopLayout({ children }: { children: ReactNode }) {
  const initialCart = await getCartData();

  return (
    <CartProvider initialCart={initialCart}>


      {children}
      <CartDrawer />
    </CartProvider>
  );
}
