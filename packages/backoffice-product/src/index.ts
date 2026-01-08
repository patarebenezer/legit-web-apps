import {
  reducer as CoreProductReducer,
  actions as CoreProductActions,
} from './store/Reducer';
import * as ICoreProductTypes from './types/index';
import * as CoreProductServices from './service/index';
import CoreProductPage from './pages/index';
import CoreAddProductPage from './pages/add';
import CoreEditProductPage from './pages/edit';

export {
  CoreProductReducer,
  CoreProductActions,
  ICoreProductTypes,
  CoreProductServices,
  CoreProductPage,
  CoreAddProductPage,
  CoreEditProductPage,
};
