import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useToast } from './ToastContext';

const BAG_KEY = 'mb_bag_v1';
const WISH_KEY = 'mb_wishlist_v1';

const readStore = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const BagContext = createContext({
  items: [],
  wishlist: [],
  bagOpen: false,
  setBagOpen: () => {},
  addToBag: () => {},
  updateQty: () => {},
  removeFromBag: () => {},
  clearBag: () => {},
  toggleWishlist: () => {},
  isWishlisted: () => false,
  bagCount: 0,
  bagTotal: 0,
});

export function BagProvider({ children }) {
  const { notify } = useToast();
  const [items, setItems] = useState(() => readStore(BAG_KEY, []));
  const [wishlist, setWishlist] = useState(() => readStore(WISH_KEY, []));
  const [bagOpen, setBagOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(BAG_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
    } catch {
      /* ignore */
    }
  }, [wishlist]);

  const addToBag = useCallback(
    (product, { size = '', color = '', qty = 1 } = {}) => {
      const chosenColor = color || product.colors?.[0] || '';
      const chosenSize = size || (product.unit === 'per meter' ? '2.5m' : 'Standard');
      const key = `${product.id}::${chosenSize}::${chosenColor}`;

      setItems((prev) => {
        const idx = prev.findIndex((entry) => entry.key === key);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + qty };
          return next;
        }
        return [
          ...prev,
          {
            key,
            id: product.id,
            name: product.name,
            price: Number(product.price) || 0,
            unit: product.unit || 'per piece',
            image: product.image || '',
            size: chosenSize,
            color: chosenColor,
            qty,
          },
        ];
      });

      notify(`Added ${product.name} to your bag`, 'success');
      setBagOpen(true);
    },
    [notify]
  );

  const updateQty = useCallback((key, delta) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.key === key ? { ...entry, qty: Math.max(0, Number((entry.qty + delta).toFixed(1))) } : entry
        )
        .filter((entry) => entry.qty > 0)
    );
  }, []);

  const removeFromBag = useCallback((key) => {
    setItems((prev) => prev.filter((entry) => entry.key !== key));
  }, []);

  const clearBag = useCallback(() => {
    setItems([]);
  }, []);

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((prev) => {
        const exists = prev.includes(product.id);
        notify(
          exists ? `Removed ${product.name} from saved pieces` : `Saved ${product.name}`,
          'success'
        );
        return exists ? prev.filter((id) => id !== product.id) : [...prev, product.id];
      });
    },
    [notify]
  );

  const isWishlisted = useCallback((id) => wishlist.includes(id), [wishlist]);

  const bagCount = useMemo(() => items.length, [items]);
  const bagTotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      wishlist,
      bagOpen,
      setBagOpen,
      addToBag,
      updateQty,
      removeFromBag,
      clearBag,
      toggleWishlist,
      isWishlisted,
      bagCount,
      bagTotal,
    }),
    [
      items,
      wishlist,
      bagOpen,
      addToBag,
      updateQty,
      removeFromBag,
      clearBag,
      toggleWishlist,
      isWishlisted,
      bagCount,
      bagTotal,
    ]
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export const useBag = () => useContext(BagContext);
