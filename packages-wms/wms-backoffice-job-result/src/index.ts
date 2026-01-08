import { reducer as CoreJobResultReducer, actions as CoreJobResultActions } from './store/Reducer'
import * as ICoreJobResultTypes from './types/index'
import * as CoreJobResultServices from './service/index'
import CoreJobResultPage from './pages/index'
import CoreProcessJobResultPage from './pages/process'
import CoreProcessStep2JobResultPage from './pages/process2'

export {
  CoreJobResultReducer,
  CoreJobResultActions,
  ICoreJobResultTypes,
  CoreJobResultServices,
  CoreJobResultPage,
  CoreProcessJobResultPage,
  CoreProcessStep2JobResultPage
}
