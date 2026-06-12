import {
    createContext,
    useState,
  useEffect,
} from "react";

export const CartContext =
  createContext();

function CartProvider({
  children,
}) {
  const [cartItems, setCartItems] =
    useState(() => {
      const savedCart =
        localStorage.getItem(
          "cartItems"
        );

      return savedCart
        ? JSON.parse(savedCart)
        : [];
    });

  useEffect(() => {
    localStorage.setItem(
      "cartItems",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  const addToCart = (book) => {
    setCartItems((prev) => {
      const existingBook =
        prev.find(
          (item) =>
            item.id === book.id
        );

      if (existingBook) {
        return prev.map((item) =>
          item.id === book.id
            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...prev,
        {
          ...book,
          quantity: 1,
        },
      ];
    });
  };

  const increaseQuantity = (
    id
  ) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (
    id
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity:
                  item.quantity - 1,
              }
            : item
        )
        .filter(
          (item) =>
            item.quantity > 0
        )
    );
  };

  const removeFromCart = (
    id
  ) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          item.id !== id
      )
    );
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;