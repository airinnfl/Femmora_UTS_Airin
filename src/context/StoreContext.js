import React, { createContext, useState } from "react";

export const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [history, setHistory] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const moveWishlistToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }

    setWishlist((prev) => prev.filter((item) => item.id !== product.id));
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0),
    );
  };

  const removeCartItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const addToWishlist = (product) => {
    const existing = wishlist.find((item) => item.id === product.id);
    if (!existing) {
      setWishlist([...wishlist, product]);
    }
  };

  const removeWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleWishlist = (product) => {
    const existing = wishlist.find((item) => item.id === product.id);

    if (existing) {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
    } else {
      setWishlist((prev) => [...prev, product]);
    }
  };

  const generateTransactionId = () => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    let result = "";

    for (let i = 0; i < 3; i++) {
      result += letters[Math.floor(Math.random() * letters.length)];
    }

    for (let i = 0; i < 3; i++) {
      result += numbers[Math.floor(Math.random() * numbers.length)];
    }

    return result;
  };

  const checkout = () => {
    if (cart.length === 0) return;

    const newHistory = {
      id: generateTransactionId(),
      items: cart,
      date: new Date().toLocaleString(),
      total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    };

    setHistory((prev) => [newHistory, ...prev]);
    setCart([]);
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        history,
        darkMode,
        setDarkMode,
        addToCart,
        moveWishlistToCart,
        decreaseQty,
        removeCartItem,
        addToWishlist,
        removeWishlist,
        toggleWishlist,
        checkout,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};
