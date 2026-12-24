import { toast } from 'react-toastify';
import {
  SET_CART,
  ADD_TO_CART,
  REMOVE_FROM_CART,
  UPDATE_CART_ITEM_COUNT,
  TOGGLE_CART_ITEM,
  SET_PAYMENT,
  SET_ADDRESS,
} from '../reducers/shoppingCartReducer';

export const setCart = (cart) => ({
  type: SET_CART,
  payload: cart,
});

export const addToCart = (product) => (dispatch) => {
  dispatch({
    type: ADD_TO_CART,
    payload: product,
  });
  toast.success(`${product.name || product.title || 'Ürün'} sepete eklendi!`);
};

export const updateCartItemCount = (productId, delta) => ({
  type: UPDATE_CART_ITEM_COUNT,
  payload: { productId, delta },
});

export const removeFromCart = (productId) => ({
  type: REMOVE_FROM_CART,
  payload: productId,
});

export const toggleCartItem = (productId) => ({
  type: TOGGLE_CART_ITEM,
  payload: productId,
});

export const setPayment = (payment) => ({
  type: SET_PAYMENT,
  payload: payment,
});

export const setAddress = (address) => ({
  type: SET_ADDRESS,
  payload: address,
});