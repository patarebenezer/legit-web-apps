export type baseResponseType = {
  code: number
  message: string
  success: boolean
  totalFilter: number
}

export type baseResponseDataType = {
  id: number
  created_by: String
  created_at: string
  updated_by: string
  updated_at: string
}

export type baseParamsType = {
  page?: number
  pageSize?: number
}

export type IListParamsPayment = {
  vendorName?: string
  poNum?: string
  poLine?: number | any
  itemCode?: string
  itemDesc?: string
  qty?: number | any
  qtyReceived?: number | any
  unitPrice?: number | any
  subtotalPrice?: number | any
  pageSize?: number | any
  page?: number | any
  idOdooVendorPayment?: number | any
  voucherNo?: string
  qtyVouchered?: number | any
  siteCode?: string
}

export type IListParamsBill = {
  vendorName?: string
  poNum?: string
  poLine?: number | any
  itemCode?: string
  itemDesc?: string
  qty?: number | any
  qtyReceived?: number | any
  unitPrice?: number | any
  subtotalPrice?: number | any
  pageSize?: number | any
  page?: number | any
  idOdooVendorBill?: number | any
  voucherNo?: string
  qtyVouchered?: number | any
  siteCode?: string
  invoiceNo?: string
}

export type dataResponsePayment = {
  id_odoo_company: number
  id_odoo_vendor_payment: number
  uuid_row: string
  vendor_name: string
  po_num: string
  po_line: number
  item_code: string
  item_desc: string
  qty: number
  qty_received: number
  unit_price: number
  subtotal_price: number
  qty_vouchered: number
  voucher_no: string
  site_code: string
  odoo_link: string
}

export type IListResponsePayment = {
  data: dataResponsePayment[]
  totalFilter: number
  success: boolean
  code: number
  message: string
}

export type dataResponseBill = {
  id_odoo_company: number
  id_odoo_vendor_bill: number
  uuid_row: string
  vendor_name: string
  po_num: string
  po_line: number
  item_code: string
  item_desc: string
  qty: number
  qty_received: number
  unit_price: number
  subtotal_price: number
  qty_vouchered: number
  voucher_no: string
  site_code: string
  odoo_link: string
  invoice_no: string
}

export type IListResponseBill = {
  data: dataResponseBill[]
  totalFilter: number
  success: boolean
  code: number
  message: string
}

export type bodyParamsCreateBill = {
  uuid: string[]
}

export type dataPayment = {
  uuid: string
  ref: string
  amount: number
  journalIdBank: number
  paymentDate: string | Date
}

export type bodyDataPayment = {
  data: dataPayment[]
}

export type IListColumnJournal = {
  id_odoo_account_journal: number
  code: string
  name: string
  type: string
  company_name: string
}

export type IListParamsJournal = baseParamsType & queryParamsJournal

export type dataResponseJournal = IListColumnJournal &
  baseResponseDataType & {
    company_id: number
    company_code: string
  }

export type IListResponseJournal = baseResponseType & {
  data: dataResponseJournal[]
}

export type queryParamsJournal = baseParamsType & {
  idOdooAccountJournal?: number | any
  name?: string
  code?: string
  type?: string
  sitesCode?: string
}
