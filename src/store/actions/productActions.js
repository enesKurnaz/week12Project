import { api } from '../../api/axios';
import {
  SET_PRODUCT_LIST,
  SET_TOTAL,
  SET_FETCH_STATE,
  SET_LIMIT,
  SET_OFFSET,
  SET_FILTER,
} from '../reducers/productReducer';

export const setProductList = (products) => ({
  type: SET_PRODUCT_LIST,
  payload: products,
});

export const setTotal = (total) => ({
  type: SET_TOTAL,
  payload: total,
});

export const setFetchState = (fetchState) => ({
  type: SET_FETCH_STATE,
  payload: fetchState,
});

export const setLimit = (limit) => ({
  type: SET_LIMIT,
  payload: limit,
});

export const setOffset = (offset) => ({
  type: SET_OFFSET,
  payload: offset,
});

export const setFilter = (filter) => ({
  type: SET_FILTER,
  payload: filter,
});

export const fetchProducts =
  ({ limit = 25, offset = 0, category, sort, filter } = {}) =>
  async (dispatch) => {
    dispatch(setFetchState('FETCHING'));

    try {
      const params = { limit, offset };
      if (category) params.category = category;
      if (sort) params.sort = sort;
      if (filter) params.filter = filter;

      const res = await api.get('/products', { params });
      const { total = 0, products = [] } = res.data || {};

      dispatch(setTotal(total));
      dispatch(setProductList(products));
      dispatch(setFetchState('FETCHED'));
    } catch (err) {
      console.error('Products fetch error:', err);
      dispatch(setFetchState('FAILED'));
    }
  };