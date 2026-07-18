import { createContext, useContext, useReducer } from "react";

const CartContext = createContext();

const initialState = {
  items: [], // { id, title, price, cover, quantity }
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM": {
      const newItem = action.payload;
      const existingItem = state.items.find((item) => item.id === newItem.id);

      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === newItem.id
              ? { ...item, quantity: item.quantity + newItem.quantity }
              : item
          ),
        };
      }

      return { ...state, items: [...state.items, newItem] };
    }

    case "REMOVE_ITEM": {
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    }

    case "CLEAR_CART": {
      return { ...state, items: [] };
    }

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = (item, quantity) => {
    dispatch({ type: "ADD_ITEM", payload: { ...item, quantity } });
  };

  const removeItem = (id) => {
    dispatch({ type: "REMOVE_ITEM", payload: id });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const getTotalItems = () =>
    state.items.reduce((acc, item) => acc + item.quantity, 0);

  const getTotalPrice = () =>
    state.items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const isInCart = (id) => state.items.some((item) => item.id === id);

  const value = {
    items: state.items,
    addItem,
    removeItem,
    clearCart,
    getTotalItems,
    getTotalPrice,
    isInCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// Custom hook para consumir el contexto más cómodo desde los componentes
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe usarse dentro de un CartProvider");
  }
  return context;
};
