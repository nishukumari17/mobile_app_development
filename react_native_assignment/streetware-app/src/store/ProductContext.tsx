import React, { createContext, useReducer, ReactNode } from 'react';

const initialState = { cartCount: 0, cartItems: [] };

const cartReducer = (state: any, action: any) => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingIndex = state.cartItems.findIndex((item: any) => item.id === action.payload.id);
      let updatedItems = [...state.cartItems];
      if (existingIndex >= 0) {
        updatedItems[existingIndex].quantity += 1;
      } else {
        updatedItems.push({ ...action.payload, quantity: 1 });
      }
      return { ...state, cartCount: state.cartCount + 1, cartItems: updatedItems };
    }
    case 'INCREMENT': {
      const updatedItems = state.cartItems.map((item: any) => 
        item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      return { ...state, cartCount: state.cartCount + 1, cartItems: updatedItems };
    }
    case 'DECREMENT': {
      const updatedItems = state.cartItems.map((item: any) => 
        item.id === action.payload.id ? { ...item, quantity: item.quantity - 1 } : item
      ).filter((item: any) => item.quantity > 0);
      return { ...state, cartCount: state.cartCount - 1, cartItems: updatedItems };
    }
    default: return state;
  }
};

export const ProductContext = createContext<any>(null);

export default function ProductProvider({ children }: { children: ReactNode }) {
  const [cartState, dispatch] = useReducer(cartReducer, initialState);
  return <ProductContext.Provider value={{ cartState, dispatch }}>{children}</ProductContext.Provider>;
}