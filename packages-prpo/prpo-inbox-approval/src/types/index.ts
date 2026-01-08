export type ICreatedBy = {
  user_id: number
  username: string
  userfullname: string
  useremail: string
  user_role: string
}

export type IListApprovalHead = {
  req_num: number
  req_num_desc: string
  status_header: number
  count_detail: number
  created_by: string
  update_date: number
  document_date: string
  stage_approval: string
  site_code: string
  whse_code: string
  created_date: string
  due_date: string
  approver1: number
  approver2: number
  approver3: number
  is_read: boolean
}

export type IApiResponseApprovalHead = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data: Array<IListApprovalHead>
  }
}

export type IListApproval = {
  detail_id?: number
  attachment?: boolean
  id: number
  site_code: string
  site_name: string
  whse_code: string
  whse_name: string
  remarks: string
  approval_type: string
  stage_approval: string
  req_num: number
  req_num_desc: string
  req_line: number
  item_code: string
  item_desc: string
  qty: number
  uom: string
  price: string
  discount: string
  approval_status: string
  ApprovalLevel: string
  approver: string
  subtotal_price: number
  vendor_price: number
  vendor_code: string
  vendor_name: string
}

export type IApiResponseApproval = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data: Array<IListApproval>
  }
}

export type FormUpdateValues = {
  actionType: number
  req_num: number
  lineIds: number[]
  updated_by: ICreatedBy
  update_date: string
}

export type FormUpdateValuesManager = {
  line_status_type: number
  line_status_purchasing: number
  req_num: any
  lineIds: []
  updated_by: ICreatedBy
}

export type FormAddPrHeadLine = {
  id?: number
  requisition: string
  whse_code?: any
  status: string
  req_source: string
  date: string
  line: string
  status_detail: string
  item: string
  due_date: string
  item_desc: string
  pr_status: string
  ordered?: string
  order_type: string
  last_update_by: string
  vendor_code: string
  vendor_name: string
  original_price_general?: string
  subtotal_price?: string
  after_discount: number
  discount?: number | undefined
  po_first: string
  po_mid: string
  po_last: string
  quoted: string
  original_price_costs: string
  freight: string
  discount_costs: string
  brokerage: string
  insurance: string
  local_freight: string
  last_price: string
  update_job_unit_cost: string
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

export type FormSubmitPR = {
  line_status_type: number
  line_status_user: number
  req_num: number
  lineIds: number[]
  updated_by?: ICreatedBy
}

export type FormSubmitPRPurchase = {
  line_status_type?: number
  line_status_purchasing?: number
  req_num: number
  lineIds: number[]
  update_date: any
  updated_by?: ICreatedBy
  site_code?: string
}

export type FormUpdatePrHeadLine = {
  id: number
  req_num: number
  req_line: number
  item_code: string
  req_num_desc: string
  due_date: string
  req_source: string
  site_code: string
  whse_code: string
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
  remarks: string
}

export type WhseCodeDetailList = {
  site_code: string
  site_name: string
  whse_code: any
  whse_name: any
  is_default: boolean
  is_selected: null
}
