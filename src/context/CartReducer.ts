import { CartState, CartAction, CartItem } from '../types';

export const initialCartState: CartState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
};

const calculateTotals = (items: CartItem[]): { totalItems: number; totalPrice: number } => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  
  return {
    totalItems,
    totalPrice: Math.round(totalPrice * 100) / 100, // Round to 2 decimal places
  };
};

export const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItemIndex = state.items.findIndex(
        item => item.product.id === action.payload.id
      );

      let newItems: CartItem[];

      if (existingItemIndex >= 0) {
        // Item already exists, increment quantity
        newItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // New item, add to cart
        const newItem: CartItem = {
          id: action.payload.id,
          product: action.payload,
          quantity: 1,
        };
        newItems = [...state.items, newItem];
      }

      const totals = calculateTotals(newItems);

      return {
        items: newItems,
        ...totals,
      };
    }

    case 'UPDATE_QUANTITY': {
      const { id, quantity } = action.payload;

      if (quantity <= 0) {
        // Remove item if quantity is 0 or less
        const newItems = state.items.filter(item => item.id !== id);
        const totals = calculateTotals(newItems);

        return {
          items: newItems,
          ...totals,
        };
      }

      const newItems = state.items.map(item =>
        item.id === id ? { ...item, quantity } : item
      );

      const totals = calculateTotals(newItems);

      return {
        items: newItems,
        ...totals,
      };
    }

    case 'REMOVE_FROM_CART': {
      const newItems = state.items.filter(item => item.id !== action.payload);
      const totals = calculateTotals(newItems);

      return {
        items: newItems,
        ...totals,
      };
    }

    case 'CLEAR_CART': {
      return initialCartState;
    }

    case 'LOAD_CART': {
      const totals = calculateTotals(action.payload);

      return {
        items: action.payload,
        ...totals,
      };
    }

    default:
      return state;
  }
};