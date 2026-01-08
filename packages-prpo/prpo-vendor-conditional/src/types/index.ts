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

export type IListVendor = {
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

export type IListItem = {
  item_code: string
  item_desc: string
  base_uom?: string
  uoms?: []
}
export type FormAddFoc = {
  item_code: string | undefined
  item_desc: string | undefined
  vendor_code: string | undefined
  vendor_name: string | undefined
  qty_minimum_order: string | undefined
  uom_min_order: string | undefined
  qty_foc_item: string | undefined
  uom_foc: string | undefined
  applies_multiply: string | undefined
  start_date: string | undefined
  end_date: string | undefined
  UoM: [] | undefined
  user: CreatedUpdatedBy
}

export type FormAddMultipleQuantity = {
  vendor_code: string | undefined
  vendor_name: string | undefined
  item_code: string | undefined
  item_name: string | undefined
  min_order: any
  uom_min: string | undefined
  startdate: string | undefined
  enddate: string | undefined
  UoM: [] | undefined
  user: CreatedUpdatedBy
}

export type FormEditMultipleQuantity = {
  id?: number
  vendor_code: string | undefined
  vendor_name: string | undefined
  item_code: string | undefined
  item_name: string | undefined
  min_order: any
  uom_min: string | undefined
  startdate: string | undefined
  enddate: string | undefined
  UoM: [] | undefined
  user: CreatedUpdatedBy
}

export type IApiResponseMultipleQuantity = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data: Array<IListMultipleQuantity>
  }
}

export type IListMultipleQuantity = {
  id: number
  item_code: string
  item_name: string
  vendor_code: string
  vendor_name: string
  min_order: number
  uom_min: string
  start_date: string
  end_date: string
  status: true
  created_by: CreatedUpdatedBy
  created_date: string
  updated_by: CreatedUpdatedBy
  update_date: string
}

export type CreatedUpdatedBy = {
  user_id: number
  username: string
  userfullname: string
  useremail: string
  user_role: string
}

export type PayloadDeleteMultiply = {
  id: number
  user: CreatedUpdatedBy
}

export type IApiResponseMoqMinOrder = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data: Array<IListMoqMinOrder>
  }
}

export type IListMoqMinOrder = {
  id: number
  vendor_code: string
  vendor_name: string
  whse_code: string
  amount: number
  status: boolean
  created_by: ICreatedBy
  created_date: string
  updated_by: ICreatedBy
  update_date: string
}

export type IFormAddMoqMinOrder = {
  vendor_code: string
  vendor_name: string
  whse_code?: string
  amount: any
  user: ICreatedBy
}

export type IFormUpdateMoqMinOrder = {
  id: number
  vendor_code: string
  vendor_name: string
  whse_code?: string
  amount: any
  user: ICreatedBy
}

export type PayloadDeleteMoqMinOrder = {
  id: number
  user: CreatedUpdatedBy
}

export type IFormVendorRank = {
  min_qty_adj: number | string
  max_qty_adj: number | string
  vendor_rank: number | string
}

export type IListMDItem = {
  id: number
  id_vendor_adj: number
  site_code: string
  site_name: null
  whse_code: string
  whse_name: null
  item_code: string
  item_name: string
  item_budget: number
  vendor_code: string
  vendor_name: null
  vendor_moq: number
  uom: string
  vendor_price: number
  vendor_min_po_price: number
  vendor_max_daily_fulfillment: number
  vendor_rank: number
  min_qty: number
  max_qty: number
  max_qty_buffer: number
  min_qty_adj: number
  max_qty_adj: number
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

// ITEM GUARANTEE

export type IListItemGuarantee = {
  id: number
  site_code: string
  whse_code: string
  item_code: string
  item_desc: string
  vendor_code: string
  vendor_name: string
  uom: string
  bottle_guarantee: true
  crate_guarantee: false
  status: true
  created_by: CreatedUpdatedBy
  created_date: string
  updated_by: CreatedUpdatedBy
  update_date: string
}

export type IListVendorRank = {
  vendor_code: string
  vendor_name: string
}

export type IFormItemGuarantee = {
  id?: number
  item_code: string
  item_desc: string
  vendor_code: string
  whse_code: string
  vendor_name: string
  uom: string
  uoms: [] | undefined
  crate_guarantee: boolean
  bottle_guarantee: boolean
  created_by: ICreatedBy
  updated_by: ICreatedBy
}

export type IApiResponseListVendorRank = {
  result: Array<IListVendorRank>
}

export type IFormItemGuaranteeDelete = {
  id: number
  user: ICreatedBy
}

export type IApiResponseItemGuarantee = {
  result: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalCount: number
    hasPrevious: boolean
    hasNext: boolean
    data: Array<IListItemGuarantee>
  }
}

export type IApiResponseListItem = {
  site_code: string
  vendor_code: string
  listItems: IListItem[]
}
