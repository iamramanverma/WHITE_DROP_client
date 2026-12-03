import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data.js';
import { api } from '../lib/api.js';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(PRODUCTS);
  const [bulkDiscounts, setBulkDiscounts] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [cart, setCart] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('wd_cart') || '[]');
      if (!Array.isArray(saved)) throw new Error('Saved cart data was not an array.');
      return saved.filter((item) => item && ['small', 'medium', 'large'].includes(item.productId) && Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 100000);
    } catch (error) {
      console.error('Saved cart could not be restored; starting with an empty cart.', error);
      return [];
    }
  });
  const [dark, setDark] = useState(() => localStorage.getItem('wd_theme') === 'dark');

  useEffect(() => {
    Promise.all([api('/products'), api('/settings')]).then(([productData, settingData]) => {
      const expectedIds = ['small', 'medium', 'large'];
      if (!Array.isArray(productData.products) || productData.products.length !== expectedIds.length || expectedIds.some((id) => !productData.products.some((product) => product.id === id))) {
        throw new Error('The live product catalogue is incomplete. Please contact us for an up-to-date quote.');
      }
      if (!Array.isArray(settingData.bulkDiscounts)) throw new Error('Live discount settings could not be loaded.');
      setProducts(productData.products);
      setBulkDiscounts(settingData.bulkDiscounts);
      setLoadError('');
    }).catch((error) => {
      setLoadError(error.message || 'Some live product details are temporarily unavailable.');
    });
  }, []);
  useEffect(() => { localStorage.setItem('wd_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('wd_theme', dark ? 'dark' : 'light');
  }, [dark]);

  const addToCart = (productId, quantity = 1, customLabel = null) => setCart((items) => {
    const count = Math.max(1, Math.min(100000, Math.floor(Number(quantity) || 1)));
    const found = items.find((item) => item.productId === productId);
    return found
      ? items.map((item) => item.productId === productId ? { ...item, quantity: Math.min(100000, item.quantity + count), ...(customLabel ? { customLabel } : {}) } : item)
      : [...items, { productId, quantity: count, ...(customLabel ? { customLabel } : {}) }];
  });
  const updateQuantity = (productId, quantity) => setCart((items) => quantity <= 0
    ? items.filter((item) => item.productId !== productId)
    : items.map((item) => item.productId === productId ? { ...item, quantity: Math.min(100000, Math.floor(Number(quantity) || 1)) } : item));
  const clearCart = () => setCart([]);
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const value = useMemo(() => ({ products, setProducts, bulkDiscounts, setBulkDiscounts, loadError, cart, addToCart, updateQuantity, clearCart, itemCount, dark, setDark }), [products, bulkDiscounts, loadError, cart, itemCount, dark]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => {
  const value = useContext(StoreContext);
  if (!value) throw new Error('useStore must be used within StoreProvider');
  return value;
};
