export type IListMDItem = {
  id?: any
  site_code?: string
  item_code?: string
  item_desc?: string
  uom?: string
  product_code?: string
  item_type?: string
}

export type IApiResponseMDItem = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data: Array<IListMDItem>
  }
}

export type IListMDVendor = {
  id?: number
  site_code?: string
  vendor_code?: string
  vendor_name?: string
  city?: string
  fax_num?: string
  address_1?: string
  address_2?: string
  address_3?: string
  address_4?: string
  email_address?: string
  email_address_2?: string
  contact?: string
  phone?: string
  terms_code?: string
  tax_code?: string
  category?: string
  vendor_email?: string
}
export type IListMDVendorContract = {
  id?: number
  site_code: string
  item_code: string
  item_desc: string
  rank: string
  vendor_code: string
  vendor_name: string
  uom: string
  price?: string | number
  effective_date?: string
  is_latest?: boolean
  break_qty_1?: string | number
  break_qty_2?: string | number
  break_qty_3?: string | number
  break_qty_4?: string | number
  break_qty_5?: string | number
  break_cost_1?: string | number
  break_cost_2?: string | number
  break_cost_3?: string | number
  break_cost_4?: string | number
  break_cost_5?: string | number
}

export type IListMDMatrix = {
  site_code: string
  product_code: string
  whse_code: string
  whse_name: string
  approval_level: string
  amount: string
  stage_approval: string
  notify_1: UserList | null
  notify_2: UserList | null
  notify_3: UserList | null
  approver_1: UserList | null
  approver_2: UserList | null
  approver_3: UserList | null
}

export type UserList = {
  user_id?: number
  username?: string
  user_role?: string | null
  useremail?: string | null
  userfullname?: string | null
}

export type INotify = {
  user_name?: string | null
  user_fullname?: string | null
  user_email?: string | null
}
export type IApprover = {
  user_name?: string | null
  user_fullname?: string | null
  user_email?: string | null
}

export type IApiResponseMDVendor = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data: Array<IListMDVendor>
  }
}

export type IApiResponseMDMatrix = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data: Array<IListMDMatrix>
  }
}

export type IListMDOutlet = {
  site_code?: string
  whse_code?: string
  whse_name?: string
}

export type IApiResponseMDOutlet = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data: Array<IListMDOutlet>
  }
}

export type ICreatedBy = {
  user_id: number
  username: string
  userfullname: string
  useremail: string
  user_role: string
}

export type FormAddPrHead = {
  status: string
  requisitionCost: string | number
  currency: string
  date: string
  requisition: string
  requester: string
  approver: string
  warehouse: string
  created_by?: ICreatedBy
}

export type IListPrHead = {
  req_num?: number
  po_num?: number | null
  document_date: string
  req_price: number
  whse_code: string
  req_status: number
  status: boolean
  created_by: ICreatedBy
  created_date: string
  updated_by: string | null
  update_date: string | null
}
