export type IListGMSecurity = {
  id: number
  auth_object_id: number
  object_id: string
  object_name: string
  object_text: string
  object_type: string
  is_visible: boolean
  is_enable: boolean
  is_mandatory: boolean
}

export type ICreateUpdateBy = {
  user_id: number
  username: string
  userfullname: string
  useremail: string
  user_role: string
}

export type IApiResponseGMSecurity = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data: Array<IListGMSecurity>
  }
}

export type IListGetRole = {
  role_id: string
  role_name: string
}

export type IListGetPage = {
  page_id: number
  page_name: string
}

export type IGetWareHouse = {
  user_id: number
  site: string
}
export type selectedMenu = {
  menu_id: number
}
export type selectedWarehouse = {
  site_code: string
  whse_code: string
  is_default: boolean
  is_selected: boolean
}
export type IUpdateRoleMenu = {
  role_id: string
  selectedMenu: selectedMenu[]
}

export type IGetDataRoleMenu = {
  role: string
}

export type IUpdateWarehouse = {
  userId: number
  site_code: string
  selectedUserWarehouse: selectedWarehouse[]
}

export type IApiResponseListWarehouse = {
  result: Array<IListWarehouse>
}

export type IApiResponseListPicEmail = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data: Array<IListPicEmail>
  }
}

export type IListPicEmail = {
  id: number
  user_name: string
  user_fullname: string
  whse: string
  user_email: string
  status: boolean
  created_by: ICreateUpdateBy
  created_date: string
  updated_by: ICreateUpdateBy
  update_date: string
  user_name_data: IUserDataList
}

export type IListWarehouse = {
  id: number
  site_code: string
  whse_code: string
  whse_name: string
  last_update: string
  row_pointer: string
  address_1: null
  address_2: null
  address_3: null
  address_4: null
}

export type IFormAddPicEmail = {
  user_name: string | undefined
  user_fullname: string | undefined
  whse: string
  user_email: string
  created_by: ICreateUpdateBy
  user_name_data: IUserDataList
}

export type IFormUpdatePicEmail = {
  id: number
  user_name: string | undefined
  user_fullname: string | undefined
  whse: string
  user_email: string
  created_by: ICreateUpdateBy
  user_name_data: IUserDataList
}

export type IPayloadDeletePicEmail = {
  id: number
  created_by: ICreateUpdateBy
  user_name_data: IUserDataList | undefined
}

export type IUserDataList = {
  user_id: number
  username: string
  user_role: string
  useremail: string
  userfullname: string
  userLabel?: string
}

export type IApiResponseUserDataList = {
  result: IUserDataList[]
}
