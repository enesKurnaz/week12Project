import { toast } from 'react-toastify';
import { api } from '../../api/axios';
import { SET_USER, LOGOUT_USER } from '../reducers/clientReducer';

export const setUser = (user) => ({
  type: SET_USER,
  payload: user,
});

export const logoutUser = () => (dispatch) => {
  localStorage.removeItem('token');
  delete api.defaults.headers.common.Authorization;
  dispatch({ type: LOGOUT_USER });
  toast.info('Çıkış yapıldı.');
};

export const loginUser =
  ({ email, password, rememberMe }) =>
  async (dispatch) => {
    try {
      const res = await api.post('/login', { email, password });
      const userData = res.data;

      dispatch(setUser(userData));

      if (userData?.token) {
        api.defaults.headers.common.Authorization = userData.token;
        if (rememberMe) {
          localStorage.setItem('token', userData.token);
        } else {
          localStorage.removeItem('token');
        }
      }

      toast.success(`Hoş geldin, ${userData.name || userData.email}!`);
      return true;
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Giriş başarısız. E-posta veya şifreni kontrol et.';
      toast.error(message);
      return false;
    }
  };

export const verifyToken = () => async (dispatch) => {
  const token = localStorage.getItem('token');
  if (!token) return;

  api.defaults.headers.common.Authorization = token;

  try {
    const res = await api.get('/verify');
    const userData = res.data;

    dispatch(setUser(userData));

    if (userData?.token) {
      localStorage.setItem('token', userData.token);
      api.defaults.headers.common.Authorization = userData.token;
    }
  } catch (err) {
    console.error('Token verify error:', err);
    localStorage.removeItem('token');
    delete api.defaults.headers.common.Authorization;
    dispatch({ type: LOGOUT_USER });
  }
};