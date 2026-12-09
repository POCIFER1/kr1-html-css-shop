import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { changeShop, parseShop, storageKey } from './shop-state';

const ShopContext = createContext(null);

function readShop(fallback) {
  try {
    return parseShop(localStorage.getItem(storageKey));
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }) {
  const [shop, setShop] = useState(() => readShop(parseShop(null)));
  const currentShop = useRef(shop);
  const canPersist = useRef(true);

  useEffect(() => {
    function refresh() {
      if (!canPersist.current) return;
      currentShop.current = readShop(currentShop.current);
      setShop(currentShop.current);
    }

    function sync(event) {
      if (event.key === storageKey || event.key === null) refresh();
    }

    window.addEventListener('storage', sync);
    window.addEventListener('pageshow', refresh);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('pageshow', refresh);
    };
  }, []);

  function update(action) {
    const next = changeShop(canPersist.current ? readShop(currentShop.current) : currentShop.current, action);
    currentShop.current = next;
    setShop(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      canPersist.current = true;
      return true;
    } catch {
      canPersist.current = false;
      return false;
    }
  }

  return <ShopContext.Provider value={{ shop, update }}>{children}</ShopContext.Provider>;
}

export function useShop() {
  return useContext(ShopContext);
}
