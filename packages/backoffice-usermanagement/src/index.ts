import { reducer as CoreUserManagementReducer, actions as CoreUserManagementActions } from './store/Reducer'
import * as ICoreUserManagementTypes from './types/index'
import * as ICoreUserManagementServices from './services/index'
import type * as TYPE from './types'

import Access from './pages/access'
import AddAccess from './pages/access/AddAccess'
import EditAccess from './pages/access/EditAccess'

import Roles from './pages/roles'
import AddRoles from './pages/roles/AddRoles'
import EditRoles from './pages/roles/EditRoles'

import User from './pages/users'
import AddUser from './pages/users/AddUser'
import EditUser from './pages/users/EditUser'

export {
  CoreUserManagementReducer,
  CoreUserManagementActions,
  ICoreUserManagementTypes,
  ICoreUserManagementServices,
  TYPE,
  Access,
  AddAccess,
  EditAccess,
  Roles,
  AddRoles,
  EditRoles,
  User,
  AddUser,
  EditUser
}
