// type for baseresponse
export type baseResponseType = {
  code: number
  message: string
  success: boolean
  totalFilter: number
}

export type baseResponseDataType = {
  id: number
  updated_by: string
  updated_at: string
}

// type base params
export type baseParams = {
  page: number
  pageSize: number
}

// type for column table
export type IListColumnPOHead = {
  id: number
  id_odoo: number
  source: string
  number_po: string
  ship_to: string
  vendor: string
  date_order: string
  error_message: string
  sites_code: string
  date_approved: string
  payment_term: string
  is_send: boolean
  created_by: string
  created_at: string
}

export type IListColumnPODetail = {
  id_odoo_detail: number
  number_gr: string
  line_num: string
  description: string
  product_qty: number
  price_unit: number
  item_code: string
  product_uom: string
  product_uom_qty: number
  date_planned: string
  quantity_done: number
  tax: string
  region: string
  brand: string
  outlet: string
  is_send: boolean
  created_by: string
  created_at: string
}

export type IListColumnPOClose = {
  name: string
  company: string
  invoice_status: string
}

export type IListColumnPOReturHead = {
  id: number
  number_po: string
  is_send: boolean
  error_message: string
  created_at: string
  created_by: string
}

export type IListColumnPOReturDetail = {
  id_odoo_gr: number
  name_odoo_gr: string
  number_gr: string
  item_code: string
  quantity_done: number
  date_gr: string
  is_send: boolean
  created_at: string
  created_by: string
}

// type params
export type IListParamsPOHead = baseParams & queryParamsPOHead
export type IListParamsPODetail = baseParams & queryParamsPODetail
export type IListParamsPOClosed = baseParams & queryParamsPOClosed
export type IListParamsPOReturHead = baseParams & queryParamsPOReturHead
export type IListParamsPOReturDetail = baseParams & queryParamsPOReturDetail

// query parameters
export type queryParamsPOHead = {
  id?: string | string[]
  idOdoo?: number | any
  source?: string
  numberPO?: string
  vendor?: string
  dateOrderFrom?: string
  dateOrderTo?: string
  sitesCode?: string
  paymentTerm?: string
  dateApprovedFrom?: string
  dateApprovedTo?: string
  errorMessage?: string
  isSend?: boolean | string
  shipTo?: string
  createdAtFrom?: string
  createdAtTo?: string
  createdBy?: string
}

export type queryParamsPODetail = {
  idOdooDetail?: number | any
  idPurchaseOrderHeader?: string | string[]
  description?: string
  productQty?: number | any
  priceUnit?: number | any
  itemCode?: string
  productUom?: string
  productUomQty?: number | any
  datePlannedFrom?: string
  datePlannedTo?: string
  quantityDone?: number | any
  taxesName?: string
  region?: string
  brand?: string
  outlet?: string
  numberGR?: string
  lineNum?: string
  isSend?: boolean | string
  createdAtFrom?: string | Date
  createdAtTo?: string | Date
  createdBy?: string
}

export type queryParamsPOClosed = {
  numberPO?: string
  sitesCode?: string
}

export type queryParamsPOReturHead = {
  id?: string | string[]
  numberPO?: string
  isSend?: boolean | string
  errorMessage?: string
  createdAtFrom?: string
  createdAtTo?: string
  createdBy?: string
}

export type queryParamsPOReturDetail = {
  idPurchaseOrderReturnHeader?: string | string[]
  itemCode?: string
  idOdooGR?: number | any
  nameOdooGR?: string
  numberGR?: string
  quantityDone?: number | any
  isSend?: boolean | string
  dateGRTo?: string
  dateGRFrom?: string
  createdAtFrom?: string
  createdAtTo?: string
  createdBy?: string
}

// type data response
export type dataResponsePOHead = baseResponseDataType &
  IListColumnPOHead & {
    id_odoo: number | null
    date_planned: string
  }

export type dataResponsePODetail = baseResponseDataType &
  IListColumnPODetail & {
    id_purchase_order_header: number
    id_odoo_detail: number | null
    order_id: number
    description: string
  }

export type dataResponsePOClosed = IListColumnPOClose & {
  id: number
}

export type dataResponsePOReturHead = baseResponseDataType & IListColumnPOReturHead
export type dataResponsePOReturDetail = baseResponseDataType &
  IListColumnPOReturDetail & {
    id_purchase_order_return_header: number
  }

// all response
export type IListResponsePOHead = baseResponseType & {
  data: dataResponsePOHead[]
}

export type IListResponsePODetail = baseResponseType & {
  data: dataResponsePODetail[]
}

export type IListResponsePOClosed = baseResponseType & {
  data: dataResponsePOClosed[]
}

export type IListResponsePOReturHead = baseResponseType & {
  data: dataResponsePOReturHead[]
}

export type IListResponsePOReturDetail = baseResponseType & {
  data: dataResponsePOReturDetail[]
}
