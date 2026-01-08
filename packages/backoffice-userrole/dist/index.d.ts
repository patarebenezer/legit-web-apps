import * as redux from 'redux'
import * as _reduxjs_toolkit from '@reduxjs/toolkit'
import * as immer_dist_internal from 'immer/dist/internal'
import * as axios from 'axios'
import { FC } from 'react'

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

interface IPropsListUserrole {
  group: string
  status: string
  search: string
  limit: number
  page: number
}
type IListUserrole = {
  brandId: number
  brandIdInternal?: string
  brandGroup: string
  brandName: string
  brandLogo?: string
  outlets?: []
  inactiveDatetime?: string | null
  isActive?: boolean
  createdAt?: string | null
  updatedAt?: string | null
}
type IApiResponse = {
  data: Array<IListUserrole>
  meta: {
    totalRowCount: number
  }
  totalData: number
}
interface IPropsAddUserrole {
  group: string
  brandName: string
  brandLogo: string
  status: string
}

type index$1_IApiResponse = IApiResponse
type index$1_IListUserrole = IListUserrole
type index$1_IPropsAddUserrole = IPropsAddUserrole
type index$1_IPropsListUserrole = IPropsListUserrole
declare namespace index$1 {
  export {
    index$1_IApiResponse as IApiResponse,
    index$1_IListUserrole as IListUserrole,
    index$1_IPropsAddUserrole as IPropsAddUserrole,
    index$1_IPropsListUserrole as IPropsListUserrole
  }
}

declare const branchOnrequestGetList: (params: IPropsListUserrole) => Promise<axios.AxiosResponse<any, any>>

declare const index_branchOnrequestGetList: typeof branchOnrequestGetList
declare namespace index {
  export { index_branchOnrequestGetList as branchOnrequestGetList }
}

declare const MainPage: FC<{}>

declare function EditUserRole(): JSX.Element

declare function AddUserRole(): JSX.Element

export {
  AddUserRole as CoreAddUserrolePage,
  EditUserRole as CoreEditUserrolePage,
  actions as CoreUserroleActions,
  MainPage as CoreUserrolePage,
  reducer as CoreUserroleReducer,
  index as CoreUserroleServices,
  index$1 as ICoreUserroleTypes
}
