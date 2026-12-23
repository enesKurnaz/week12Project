export const SET_USER = 'SET_USER';
export const LOGOUT_USER = 'LOGOUT_USER';

const initialState = {
  user: {},
  addressList: [],
  creditCards: [],
  roles: [],
  theme: '',
  language: '',
};

export function clientReducer(state = initialState, action) {
  switch (action.type) {
    case SET_USER:
      return { ...state, user: action.payload };
    case LOGOUT_USER:
      return { ...state, user: {} };
    default:
      return state;
  }
}