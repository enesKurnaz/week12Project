import { SET_CATEGORIES } from '../reducers/globalReducer';

const API_BASE_URL = 'https://workintech-fe-ecommerce.onrender.com';

export const setCategories = (categories) => ({
  type: SET_CATEGORIES,
  payload: categories,
});

export const fetchCategories = () => async (dispatch) => {
  try {
    const res = await fetch(`${API_BASE_URL}/categories`);
    if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
    const data = await res.json();
    dispatch(setCategories(data));
  } catch (err) {
    console.error('Categories fetch error:', err);
  }
};