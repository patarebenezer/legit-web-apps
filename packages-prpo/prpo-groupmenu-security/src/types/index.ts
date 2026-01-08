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
