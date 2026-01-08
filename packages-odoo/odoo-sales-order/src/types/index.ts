// type for baseresponse
export type baseResponseType = {
  code: number
  message: string
  success: boolean
  totalFilter: number
}

export type baseResponseDataType = {
  id: number
  created_by: string
  created_at: string
  updated_by: string
  updated_at: string
}

// type base params
export type baseParams = {
  page: number
  pageSize: number
}

// type for column table
export type IListColumnSOHeader = {
  id: number
  id_odoo: number
  number_so: string
  ship_from: string
  create_date: string
  error_message: string
  vendor: string
  payment_term: string
  date_order: string
  sites_code: string
  is_send: boolean
  created_at: string
  created_by: string
}

export type IListColumnSODetail = {
  id_odoo_detail: number
  name: string
  item_code: string
  qty_delivered: number
  product_uom_qty: number
  line_num: string
  quantity_done: number
  on_hand_qty: number
  product_uom: string
  price_unit: number
  price_avg: number
  region: string
  brand: string
  outlet: string
  number_delivery: string
  tax: string
  is_send: boolean
  created_at: string
  created_by: string
}

export type IListColumnSOReturHead = {
  id: number
  number_so: string
  is_send: boolean
  error_message: string
  created_at: string
  created_by: string
}

export type IListColumnSoReturDetail = {
  id_odoo_delivery: string
  name_odoo_delivery: string
  item_code: string
  number_delivery: string
  quantity_done: number
  date_delivery: string
  is_send: boolean
  created_at: string
  created_by: string
}

export type IListParamsSOHeader = baseParams & queryParamsSOHead
export type IListParamsSODetail = baseParams & queryParamsSODetail
export type IListParamsSOReturHead = baseParams & queryParamsSOReturHead
export type IListParamsSOReturDetail = baseParams & queryParamsSOReturDetail

export type queryParamsSOHead = {
  id?: string | string[]
  idOdoo?: number | any
  numberSO?: string
  shipFrom?: string
  createDateFrom?: string
  createDateTo?: string
  vendor?: string
  paymentTerm?: string
  dateOrderFrom?: string
  dateOrderTo?: string
  sitesCode?: string
  errorMessage?: string
  isSend?: boolean | string
  createdAtFrom?: string
  createdAtTo?: string
  createdBy?: string
}

export type queryParamsSODetail = {
  idSalesOrderHeader?: string | string[]
  idOdooDetail?: number | any
  name?: string
  itemCode?: string
  qtyDelivered?: number | any
  productUomQty?: number | any
  quantityDone?: number | any
  onHandQty?: number | any
  productUom?: string
  priceUnit?: number | any
  priceAvg?: number | any
  region?: string
  brand?: string
  outlet?: string
  numberDelivery?: string
  lineNum?: string
  tax?: string
  isSend?: boolean | string
  createdAtFrom?: string
  createdAtTo?: string
  createdBy?: string
}

export type queryParamsSOReturHead = {
  id?: string | string[]
  numberSO?: string
  errorMessage?: string
  isSend?: boolean | string
  createdAtFrom?: string
  createdAtTo?: string
  createdBy?: string
}

export type queryParamsSOReturDetail = {
  idSalesOrderReturnHeader?: string | string[]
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

// response data
export type dataResponseSOHead = baseResponseDataType &
  IListColumnSOHeader & {
    id_odoo: number
  }

export type dataResponseSODetail = baseResponseDataType &
  IListColumnSODetail & {
    id_sales_order_header: number
    id_odoo_detail: number | null
    order_id: number | null
  }

export type dataResponseSOReturHead = baseResponseDataType & IListColumnSOReturHead
export type dataResponseSoReturDetaiil = baseResponseDataType &
  IListColumnSoReturDetail & {
    id_sales_order_return_header: number
  }

// all response
export type IListResponseSOHead = baseResponseType & {
  data: dataResponseSOHead[]
}

export type IListResponseSODetail = baseResponseType & {
  data: dataResponseSODetail[]
}

export type IListResponseSOReturHead = baseResponseType & {
  data: dataResponseSOReturHead[]
}

export type IListResponseSOReturDetail = baseResponseType & {
  data: dataResponseSoReturDetaiil[]
}
