export const SET_CART = 'SET_CART';
export const ADD_TO_CART = 'ADD_TO_CART';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
export const UPDATE_CART_ITEM_COUNT = 'UPDATE_CART_ITEM_COUNT';
export const TOGGLE_CART_ITEM = 'TOGGLE_CART_ITEM';
export const SET_PAYMENT = 'SET_PAYMENT';
export const SET_ADDRESS = 'SET_ADDRESS';

const initialState = {
  cart: [],
  payment: {},
  address: {},
};

export function shoppingCartReducer(state = initialState, action) {
  switch (action.type) {
    case SET_CART:
      return { ...state, cart: action.payload };

    case ADD_TO_CART: {
      const product = action.payload;
      const existingIndex = state.cart.findIndex(
        (item) => String(item.product.id) === String(product.id)
      );

      if (existingIndex !== -1) {
        const updatedCart = state.cart.map((item, idx) =>
          idx === existingIndex ? { ...item, count: item.count + 1 } : item
        );
        return { ...state, cart: updatedCart };
      }

      return {
        ...state,
        cart: [...state.cart, { count: 1, checked: true, product }],
      };
    }

    case UPDATE_CART_ITEM_COUNT: {
      const { productId, delta } = action.payload;
      const updatedCart = state.cart
        .map((item) =>
          String(item.product.id) === String(productId)
            ? { ...item, count: item.count + delta }
            : item
        )
        .filter((item) => item.count > 0);
      return { ...state, cart: updatedCart };
    }

    case REMOVE_FROM_CART:
      return {
        ...state,
        cart: state.cart.filter(
          (item) => String(item.product.id) !== String(action.payload)
        ),
      };

    case TOGGLE_CART_ITEM:
      return {
        ...state,
        cart: state.cart.map((item) =>
          String(item.product.id) === String(action.payload)
            ? { ...item, checked: !item.checked }
            : item
        ),
      };

    case SET_PAYMENT:
      return { ...state, payment: action.payload };

    case SET_ADDRESS:
      return { ...state, address: action.payload };

    default:
      return state;
  }
}