export type IListMasterVendor = {
  id: number
  site_code: string
  vendor_code: string
  vendor_name: string
  city: string
  fax_num: string
  address_1: string
  address_2: string
  address_3: string
  address_4: string
  email_address: string
  contact: string
  phone: string
  terms_code: string
  tax_code: string
  category: string
  last_update: string
  row_pointer: string
}

export type RfqHeader = {
  site_code: string
  rfq_num: number
  due_date: string
  formatted_due_date: string
  rfq_stat: string
  rfq_description: string
  rfq_reason: string
  status: true
  created_by: ICreatedBy
  created_date: string
  updated_by: ICreatedBy
  update_date: string
  is_rfq_approval: boolean
}

export type RfqDetail = {
  id: number
  site_code: string
  rfq_num: number
  rfq_line: number
  req_num: number
  req_line: number
  item_code: string
  item_desc: string
  qty: number
  price: number
  uom: string
  vendor_code: string
  vendor_qty: number
  vendor_price: number
  vendor_curr: string
  rfq_detail_stat: string
  status: boolean
  created_by: ICreatedBy
  created_date: string
  updated_by: ICreatedBy
  update_date: string
}

export type IListRfqGenerateList = {
  rfq_header: RfqHeader
  rfq_detail: Array<RfqDetail>
}

export type IListRfqGenerateListLine = {
  id: number
  site_code: string
  rfq_num_desc: string
  rfq_num: number
  rfq_line: number
  req_num_desc: string
  req_line: number
  item_code: string
  item_desc: string
  qty: number
  price: string
  uom: string
  vendor_code: string
  vendor_name: string
  vendor_qty: number
  after_discount: number
  vendor_price: string
  vendor_curr: string
  rfq_detail_stat: string
  status: boolean
  created_by?: ICreatedBy
  created_date: string
  updated_by?: ICreatedBy
  update_date: string
  str_line_status_purchasing?: string
}

export type IListVendorPricing = {
  id: number
  site_code: string
  rfq_num: number
  rfq_line: number
  vendor_seq: number
  vendor_code: string
  vendor_name: string
  vendor_qty: number
  vendor_price: number
  after_discount: number
  vendor_curr: string
  rfq_vendor_stat: string
  status: boolean
  created_by: ICreatedBy
  created_date: string
  updated_by: ICreatedBy
  update_date: string
}

export type FormCreateRfq = {
  rfq_num?: number
  site_code?: string
  due_date?: string
  req_num?: string
  line_from?: number
  line_to?: number
  created_by?: ICreatedBy
  list_line?: []
}

export type FormAddPrHeadLine = {
  id?: number
  requisition: string
  status: string
  date: string
  line: string
  status_detail: string
  item: string
  due_date: string
  item_desc: string
  pr_status: string
  ordered: string
  order_type: string
  last_update_by: string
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

export type FormAddVendorPrice = {
  site_code: string | undefined
  rfq_num: string | undefined
  rfq_line: string | undefined
  vendor_code: string | undefined
  vendor_curr: string
  vendor_qty: string | undefined
  vendor_price?: number | string
  discount?: number | string
  after_discount?: number | string
  subtotal_price?: number | string
  vendor_name: string
  status: string
  due_date: string
  item: string
  item_desc: string
  seq: string
  created_by?: ICreatedBy
}

export type FormVendorSelect = {
  site_code: string
  rfq_num: number
  rfq_line: number
  rfq_vendor_id: number
  updated_by?: ICreatedBy
}

export type FormCreateRfqApproval = {
  rfq_num: string
  rfq_type: number
  rfq_approval_status: number
  requestor?: ICreatedBy
  list_rfq_approver: any
  rfq_attachment: any
}

export type FormVendorSelectList = {
  site_code: string
  rfq_num: number
  rfq_vendor_id_list: any
  updated_by?: ICreatedBy
}

export type ICreatedBy = {
  user_id: number
  username: string
  userfullname: string
  useremail: string
  user_role: string
}

export type IListRfqItemList = {
  rfq: string
  line: string
  item: string
  desc: string
  qty: string
  vendor_code: string
  vendor_name: string
  price: string
  currency: string
}

export type IListRfqApproval = {
  rfq_num: number
  rfq_num_desc: string
  rfq_action: string
  total_line: number
  isAllowAction: boolean
}

export type IApiResponseRfqGenerateList = {
  result: {
    rfq_header?: RfqHeader
    rfq_detail?: {
      currentPage: number
      totalPages: number
      pageSize: number
      totalCount: number
      hasPrevious: boolean
      hasNext: boolean
      data: Array<RfqDetail>
    }
  }
  // result: {
  //   currentPage: number
  //   totalPages: number
  //   pageSize: number
  //   totalCount: number
  //   hasPrevious: boolean
  //   hasNext: boolean
  //   data?: Array<IListRfqGenerateList>
  // }
}

export type IApiResponseRfqGenerateListExst = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data?: Array<IListRfqGenerateList>
  }
}

export type IApiResponseVendorPricing = {
  // result: {
  //   currentPage: number
  //   totalPages: number
  //   pageSize: number
  //   totalCount: number
  //   hasPrevious: boolean
  //   hasNext: boolean
  //   data: Array<IListVendorPricing>
  // }
  result: Array<IListVendorPricing>
}

export type IApiResponseRfqItemList = {
  result: {
    rfq_header?: RfqHeader
    rfq_detail?: {
      currentPage: number
      totalPages: number
      pageSize: number
      totalCount: number
      hasPrevious: boolean
      hasNext: boolean
      data: Array<RfqDetail>
    }
  }
}

export type deleteVendor = {
  id: number | undefined
  updated_by: ICreatedBy
}

export type updateRfqApproval = {
  rfq_num: number
  requestor?: ICreatedBy
  arrayId: number[]
  attachment: any
}

export type deleteLine = {
  site_code: string | undefined
  rfq_num: number | undefined
  rfq_line: number | undefined
  updated_by: ICreatedBy
}

export type valueRfq = {
  site_code: string
  rfq_num: number
  rfq_line: number
}

export type headRfqAprroval = {
  user_id: number
  user_role: string
  site_code: string
  PageNumber: number
  PageSize: number
  QuerySearch?: string
  Paged: boolean
}
