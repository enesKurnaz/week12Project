import {
  legacy_createStore as createStore,
  applyMiddleware,
  combineReducers,
} from 'redux';
import { thunk } from 'redux-thunk';
import { globalReducer } from './reducers/globalReducer';
import { clientReducer } from './reducers/clientReducer';

const rootReducer = combineReducers({
  global: globalReducer,
  client: clientReducer,
});

export const store = createStore(rootReducer, applyMiddleware(thunk));