import {
  legacy_createStore as createStore,
  applyMiddleware,
  combineReducers,
} from 'redux';
import { thunk } from 'redux-thunk';
import { globalReducer } from './reducers/globalReducer';
import { clientReducer } from './reducers/clientReducer';
import { shoppingCartReducer } from './reducers/shoppingCartReducer';
import { productReducer } from './reducers/productReducer';

const rootReducer = combineReducers({
  global: globalReducer,
  client: clientReducer,
  shoppingCart: shoppingCartReducer,
  product: productReducer,
});

export const store = createStore(rootReducer, applyMiddleware(thunk));