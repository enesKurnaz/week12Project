export const SET_CATEGORIES = 'SET_CATEGORIES';

const initialState = {
  categories: [],
};

export function globalReducer(state = initialState, action) {
  switch (action.type) {
    case SET_CATEGORIES:
      return { ...state, categories: action.payload };
    default:
      return state;
  }
}