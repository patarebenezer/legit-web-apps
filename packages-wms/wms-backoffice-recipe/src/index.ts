import { reducer as CoreRecipeonReducer, actions as CoreRecipeonActions } from './store/Reducer'
import * as ICoreRecipeonTypes from './types/index'
import * as CoreRecipeonServices from './service/index'
import CoreRecipePage from './pages/index'
import CoreRecipeAdd from './pages/add'
import CoreRecipeEdit from './pages/edit'

export {
  CoreRecipeEdit,
  CoreRecipeAdd,
  CoreRecipeonReducer,
  CoreRecipeonActions,
  ICoreRecipeonTypes,
  CoreRecipeonServices,
  CoreRecipePage
}
