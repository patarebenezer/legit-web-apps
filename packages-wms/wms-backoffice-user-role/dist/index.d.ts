import * as redux from 'redux'
import * as _reduxjs_toolkit from '@reduxjs/toolkit'
import * as immer_dist_internal from 'immer/dist/internal'
import * as axios from 'axios'
import React, { FC } from 'react'

interface Istate {
  filter: {
    group: ''
    status: ''
    search: ''
    limit: 20
    page: 0
  }
}

declare const actions: _reduxjs_toolkit.CaseReducerActions<
  {
    brandGetList: (
      state: immer_dist_internal.WritableDraft<Istate>,
      action: {
        payload: any
        type: string
      }
    ) => {
      filter: any
    }
  },
  'BACKOFFICE-BRAND'
>
declare const reducer: redux.Reducer<Istate, redux.AnyAction>

interface IPropsListUserRole {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
  status?: string | null
}
type IListUserRole = {
  id: string
  name: string
  isActive: boolean
  roleAccesses: Array<{
    id: string
    roleId: string
    roleName: string
    accessId: string
    accessName: string
    isView: boolean
    isManage: boolean
    createdAt: string
    createdBy: null
    updatedAt: null
    updatedBy: null
  }>
  createdAt: string
  createdBy: string
  updatedAt: string
  updatedBy: string
}
type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListUserRole>
}
interface IPropsAddUserRole {
  name: string | null
  isActive: boolean | null
  roleAccesses: Array<{
    accessId: string
    isView: boolean
    isManage: boolean
  }>
}
interface IPropsUpdateUserRole {
  id: string | null
  name: string | null
  isActive: boolean | null
  roleAccesses: Array<{
    accessId: string
    isView: boolean
    isManage: boolean
  }>
}
type IListAccess = {
  id: string
  code: string
  name: string
  createdAt: string
  createdBy: string
  updatedAt: string
  updatedBy: null
}
type IApiAccessListResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListAccess>
}
type IApiDetailUserRoleResponse = {
  data: {
    id: string
    name: string
    isActive: boolean
    roleAccesses: Array<{
      id: string
      roleId: string
      roleName: string
      accessId: string
      accessName: string
      isView: boolean
      isManage: boolean
      createdAt: string
      createdBy: null
      updatedAt: null
      updatedBy: null
    }>
    createdAt: string
    createdBy: string
    updatedAt: string
    updatedBy: string
  }
}

type index$1_IApiAccessListResponse = IApiAccessListResponse
type index$1_IApiDetailUserRoleResponse = IApiDetailUserRoleResponse
type index$1_IApiResponse = IApiResponse
type index$1_IListAccess = IListAccess
type index$1_IListUserRole = IListUserRole
type index$1_IPropsAddUserRole = IPropsAddUserRole
type index$1_IPropsListUserRole = IPropsListUserRole
type index$1_IPropsUpdateUserRole = IPropsUpdateUserRole
declare namespace index$1 {
  export {
    index$1_IApiAccessListResponse as IApiAccessListResponse,
    index$1_IApiDetailUserRoleResponse as IApiDetailUserRoleResponse,
    index$1_IApiResponse as IApiResponse,
    index$1_IListAccess as IListAccess,
    index$1_IListUserRole as IListUserRole,
    index$1_IPropsAddUserRole as IPropsAddUserRole,
    index$1_IPropsListUserRole as IPropsListUserRole,
    index$1_IPropsUpdateUserRole as IPropsUpdateUserRole
  }
}

declare const userRoleOnrequestGetList: (params: IPropsListUserRole) => Promise<axios.AxiosResponse<any, any>>
declare const userRoleOnrequestAdd: (params: IPropsAddUserRole) => Promise<axios.AxiosResponse<any, any> | undefined>
declare const userRoleOnrequestDetail: (id: string) => Promise<axios.AxiosResponse<any, any>>
declare const userRoleOnrequestUpdate: (
  params: IPropsUpdateUserRole,
  id: string
) => Promise<axios.AxiosResponse<any, any>>
declare const userRoleOnrequestGetListAccess: () => Promise<axios.AxiosResponse<any, any>>

declare const index_userRoleOnrequestAdd: typeof userRoleOnrequestAdd
declare const index_userRoleOnrequestDetail: typeof userRoleOnrequestDetail
declare const index_userRoleOnrequestGetList: typeof userRoleOnrequestGetList
declare const index_userRoleOnrequestGetListAccess: typeof userRoleOnrequestGetListAccess
declare const index_userRoleOnrequestUpdate: typeof userRoleOnrequestUpdate
declare namespace index {
  export {
    index_userRoleOnrequestAdd as userRoleOnrequestAdd,
    index_userRoleOnrequestDetail as userRoleOnrequestDetail,
    index_userRoleOnrequestGetList as userRoleOnrequestGetList,
    index_userRoleOnrequestGetListAccess as userRoleOnrequestGetListAccess,
    index_userRoleOnrequestUpdate as userRoleOnrequestUpdate
  }
}

declare const MainPage: React.FC<{}>

type IProps$2 = {
  userRoleId: string
}
declare const EditUserRole: FC<IProps$2>

interface IProps$1 {
  dynamicRoute: string
}
declare const AddUserRole: React.FC<IProps$1>

type IProps = {
  userRoleId: string
}
declare const DetailUserRole: FC<IProps>

export {
  AddUserRole as CoreAddUserrolePage,
  DetailUserRole as CoreDetailUserrolePage,
  EditUserRole as CoreEditUserrolePage,
  actions as CoreUserroleActions,
  MainPage as CoreUserrolePage,
  reducer as CoreUserroleReducer,
  index as CoreUserroleServices,
  index$1 as ICoreUserroleTypes
}
