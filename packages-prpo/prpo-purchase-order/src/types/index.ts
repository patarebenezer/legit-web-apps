export type ICreatedBy = {
  user_id: number
  username: string
  userfullname: string
  useremail: string
  user_role: string
}

export type IListSyncPo = {
  po_num: string
  po_num_desc: string
  site_code: string
  sync_status: string
  count_po_line_sabre: number
  count_po_line_infor: number
  created_by: ICreatedBy
}

export type IListPoAtoApprovalHead = {
  po_num: string
  po_num_desc: string
  site_code: string
  count_line: number
  created_by: ICreatedBy
  po_date: string
  vendor_code: string
  vendor_name: string
  whse_code: string
}

export type IListPoAtoApprovalLine = {
  po_num: string
  po_num_desc: string
  site_code: string
  item_code: string
  item_desc: string
  po_line: string
  vendor_code: string
  vendor_name: string
  whse_code: string
}

export type IListSyncPoScp = {
  site_code: string
  po_num_desc: string
  count_po_line_sabre: number
  sync_status: string
  sync_status_code: number
  is_processed_scp: boolean
  processed_date_scp: null
}

export type IListSyncPoLines = {
  site_code: string
  po_num: string
  po_num_desc: string
  item_code_sabre: string
  item_desc_sabre: string
  po_line_sabre: string
  po_line_infor: string
}

export type IPropsSyncPo = {
  PageSize: number
  PageNumber: number
  QuerySearch: string
  paged: boolean
}

export type IPropsSyncScpPo = {
  PageSize: number
  PageNumber: number
  QuerySearch: string
  paged: boolean
}

export type IPropsSyncPoLines = {
  site_code: string
  po_num_desc: string | undefined
}

export type IPropsSyncPoScpLines = {
  site_code: string
  po_num_desc: string | undefined
}

export type IListPoReport = {
  po_num: string
  po_num_desc: string
  str_po_status: string
  req_num: string
  po_date: string
  due_date: string
  whse_code: string
  created_by: string
  create_date: string
  edited_by: string
  edit_date: string
  po_status: string
  vendor_code: string
  vendor_name: string
  status: boolean
}

export type IApiResponsePoReport = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data: Array<IListPoReport>
  }
}

export type IApiResponseSyncPo = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data: Array<IListSyncPo>
  }
}

export type IApiResponseSyncPoScp = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data: Array<IListSyncPoScp>
  }
}

export type IApiResponseSyncPoLines = {
  result: {
    status: string
    message: string
    syncPODetails: Array<IListSyncPoLines>
  }
}

export type IApiResponseSyncPoScpLines = {
  result: {
    success: string
    message: string
    syncPODetails: Array<IListSyncPoScpLines>
  }
}

export type IListSyncPoScpLines = {
  site_code: string
  po_num_desc: string
  po_line: number
  item_code: string
  item_desc: string
  remarks: string
}

export type IListPrHead = {
  req_num?: number
  po_num?: number | null
  po_num_desc: string
  document_date: string
  req_price: number
  whse_code: string
  vendor_code: string
  vendor_name: string
  str_po_status: string
  po_status_name: string
  po_price: string
  po_date: string
  req_status: number
  status: boolean
  created_by: ICreatedBy
  created_date: string
  updated_by: string | null
  update_date: string | null
}

export type FormAddPrHead = {
  po_num?: any
  po_status: number
  status: string
  req_source?: string
  site_code?: string
  po_num_desc: string
  currency: string
  date: string
  requisition: string
  requester: string
  str_po_status: string
  po_type: string
  warehouse: string
  whse_code: string
  vendor_code: string
  vendor_name: string
  tax_code: string
  tax_amount?: string
  remarks: string
  po_date: string
  po_price?: string
  updated_by?: ICreatedBy
  contact: string
  phone: string
  fax: string
  other: string
  address: string
  category: string
  category_desc: string
  email: string
  prepaid_amount?: string
  terms_desc: string
  terms: string
  req_num: string
}

export type FormAddPoLine = {
  po_num: string
  po_num_desc: string
  po_line: string
  whse_code: string
  req_num_desc: string
  item_code: string
  item_name: string
  vendor_code: string
  vendor_name: string
  remarks: string
  str_po_status: string
  qty: string
  uom: string
  due_date: string
  vendor_price?: string
  item_cost?: string
  ext_cost?: string
}

export type FormUpdatePrHeadLine = {
  id: number
  req_num: number
  req_line: number
  po_line: number
  site_code: string
  str_po_status: string
  whse_code: string
  req_num_desc: string
  item_code: string
  item_desc: string
  qty: number
  uom: string
  vendor_code: string
  vendor_price: number
  vendor_curr: string
  discount: number
  is_inventory: boolean
  line_status_purchasing: number
  line_status_user: number
  str_line_status_purchasing: string
  str_line_status_user: string
  expire_date: string
  status: true
  created_by?: ICreatedBy
  updated_by?: ICreatedBy
  created_date: string
}

export type FormSubmitPR = {
  line_status_type?: number
  line_status_user?: number
  req_num: number
  update_date: any
  lineIds: number[]
  updated_by?: ICreatedBy
}

export type formUpdatePOStatus = {
  po_num_list: number[]
  updated_by: ICreatedBy
}

export type IFormSyncAction = {
  po_num_desc: string | undefined
  site_code: string
}

export type IFormSyncScpAction = {
  po_num_desc: string | undefined
  site_code: string
}

export type IFormReroute = {
  po_num: number
  po_line: number
  created_by: ICreatedBy
}
