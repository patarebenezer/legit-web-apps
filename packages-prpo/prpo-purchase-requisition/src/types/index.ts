export type IListWarehouse = {
  _id: string
  site_code: string
  whse_code: string
  whse_name: string
  createdAt: string
  updatedAt: string
  __v: number
}

export type IListRequisitionSource = {
  code: string
  name: string
}

export type IListPrHead = {
  req_num?: number
  po_num?: number | null
  po_num_desc?: number | null
  document_date: string
  req_price: number
  whse_code: string
  req_num_desc: string
  status_header: string
  req_status: number
  status: boolean
  created_by: ICreatedBy
  created_date: string
  updated_by: string | null
  update_date: string | null
}

export type FormAddPrHead = {
  status: string
  req_source?: string
  site_code?: string
  requisitionCost: string | number | undefined
  currency: string
  date: string
  requisition: string
  requester: string
  approver: string
  warehouse: string
  created_by?: ICreatedBy
}

export type FormConvertPo = {
  req_num: number
  line_from: number
  lineIds: []
  line_to: number
  po_num: number
  po_type: string
  updated_by: ICreatedBy
  update_date: string
}

export type FormSubmitPR = {
  line_status_type?: number
  line_status_user?: number
  req_num: number
  update_date: any
  lineIds: number[]
  updated_by?: ICreatedBy
  site_code?: string
}

export type ICreatedBy = {
  user_id: number
  username: string
  userfullname: string
  useremail: string
  user_role: string
}

export type FormAddPrHeadLine = {
  requisition: string | undefined
  status: string
  site_code: string
  whse_code: string
  req_source?: string
  req_num_desc: string
  date: string
  line: string
  status_detail: string
  item: string
  due_date: string | null
  item_desc: string
  pr_status: string
  ordered: string
  order_type: string
  last_update_by: string
  remarks: string
  vendor_code: string
  vendor_name: string
  original_price_general: string
  discount: string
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

export type FormUpdatePrHeadLine = {
  id: number
  req_num: number
  req_line: number
  site_code: string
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
  document_date: string
  created_by?: ICreatedBy
  updated_by?: ICreatedBy
  created_date: string
}

export type IListPrReport = {
  req_num: number
  po_num_desc: string
  rfq_num_desc: string
  req_num_desc: string
  req_line: string
  item_code: string
  item_desc: string
  qty: number
  uom: string
  vendor_code: string
  vendor_name: string
  after_discount: string
  site_code: string
  str_line_status_user: string
  str_line_status_purchasing: string
  po_num: number
  document_date: string
  due_date: string
  req_price: number
  whse_code: string
  req_status: number
  status: boolean
  created_by: string
  created_date: string
  updated_by: string
  update_date: string
}

export type IApiResponsePrReport = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data: Array<IListPrReport>
  }
}

export type IListPrHistory = {
  req_num?: number
  req_num_desc?: string
  str_status_header?: string
  qty?: string
  uom?: string
  subtotal_price?: string
  vendor_price?: string
  po_num?: number
  document_date?: string
  req_price?: number
  whse_code?: string
  req_status?: number
  status?: boolean
  created_by?: ICreatedBy
  created_date?: string
  updated_by?: string
  update_date?: string
}

export type IApiResponsePrHistory = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data: Array<IListPrHistory>
  }
}

export type FormAddPrMoq = {
  req_num: number
  req_line: number
  item_code: string
  item_desc: string
  qty: number | undefined | null
  uom: string
  vendor_code: string
  vendor_name: string
  vendor_price: number
  vendor_curr: string
  discount: number
  whse_code: string
  due_date: string
  req_source: string
  remarks: string
  subtotal_price: any
  created_by: ICreatedBy
  UoM: [] | undefined
  status: string
  adjustment_qty_validation: AdjustmenQtyValidation
  moq_quantity_validation: MoqQuantityValidation
  multiple_quantity_validation: MultiplyQtyValidation
  min_max_historical_validation: MinMaxHistoricalValidation
}

export type MoqWhseList = {
  site_code: string
  site_name: string
  whse_code: string
  whse_name: string
  is_default: boolean
  is_selected: null
}

export type IListItem = {
  item_code: string
  item_desc: string
  base_uom?: string
  uoms?: []
}

export type MoqResponseList = {
  vendor_name_custom: string
  vendor_name: string
  vendor_code: string
  moq_amount_validation: AmountValidation
  pr_line_details: MoqPrLinesList[]
}

export type MoqPrLinesList = {
  req_num: number
  req_num_desc: string
  req_line: number
  site_code: string
  whse_code: string
  item_code: string
  item_desc: number
  uom: string
  qty: number
  due_date: string
  vendor_price: number
  vendor_name: string | undefined
  vendor_code: string | undefined
  adjustment_qty_validation: AdjustmenQtyValidation
  moq_quantity_validation: MoqQuantityValidation
  multiple_quantity_validation: MultiplyQtyValidation
  min_max_historical_validation: MinMaxHistoricalValidation
  status: string
}

export type AmountValidation = {
  total_qty: any
  total_amount: any
  vendor_moq_amount: any
  check_moq_amount: boolean
  check_moq_amount_status: number
  check_moq_amount_status_desc: string
  validation_message: string
}

export type AdjustmenQtyValidation = {
  qty: number
  uom: string
  min_qty: number
  max_qty: number
  check_adjustment_min_max: boolean
  check_adjustment_min_max_status: number
  check_adjustment_min_max_status_desc: string
  validation_message: string
}

export type MultiplyQtyValidation = {
  qty: number
  uom: string
  multiple_quantity: number
  check_multiple_quantity: boolean
  check_multiple_quantity_status: number
  check_multiple_quantity_status_desc: string
  validation_message: string
}

export type MoqQuantityValidation = {
  qty: number
  uom: string
  vendor_moq_quantity: number
  check_moq_quantity: boolean
  check_moq_quantity_status: number
  check_moq_quantity_status_desc: string
  validation_message: string
}

export type MinMaxHistoricalValidation = {
  qty: number
  min_qty: number
  max_qty: number
  check_min_max: boolean
  check_min_max_status: number
  check_min_max_status_desc: string
  validation_message: string
}

export type IMoqCheckAutoApproval = {
  req_num: number
  req_num_desc: string
  site_code: string
  submitAutoApprovals: ISubmitAutoApproval[]
}

export type ISubmitAutoApproval = {
  req_line: number
  whse_code: string
  item_code: string
  item_desc: string
  qty: number
  uom: string
}

export type FormDeletePayload = {
  id: number
  user: ICreatedBy
}
