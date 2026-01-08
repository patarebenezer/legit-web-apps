import { reducer as CoreARCharactersReducer, actions as CoreARCharactersActions } from './store/Reducer'
import * as ICoreARCharactersTypes from './types/index'
import * as CoreARCharactersServices from './service/index'
import CoreARCharactersPage from './pages/table/index'
import CoreEditARCharactersPage from './pages/detail/index'
import CoreAddARCharactersPage from './pages/add/index'

export {
  CoreARCharactersReducer,
  CoreARCharactersActions,
  ICoreARCharactersTypes,
  CoreARCharactersServices,
  CoreARCharactersPage,
  CoreEditARCharactersPage,
  CoreAddARCharactersPage
}
