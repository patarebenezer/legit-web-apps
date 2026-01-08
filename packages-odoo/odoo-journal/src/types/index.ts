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
export type IListColumnJournal = {
  id_odoo_account_journal: number
  code: string
  name: string
  type: string
  company_name: string
}

export type IListColumnJournalHeader = {
  id: string
  id_odoo: number
  source: string
  name_trx: string
  date_trx: string
  error_message: string
  number: string
  vendor: string
  sites_code: string
  journal_name: string
  created_at: string
  created_by: string
  is_send: boolean
}

export type IListColumnJournalDetail = {
  amount: number
  region: string
  brand: string
  outlet: string
  is_stock_opname_plus: boolean
  product_code: string
  item_code: string
  created_at: string
  created_by: string
}

export type IListColumnHrPcTrxDetail = {
  amount_debit: number
  amount_credit: number
  region: string
  brand: string
  outlet: string
  account_code_debit: string
  account_code_credit: string
  created_at: string
  created_by: string
}

export type IListColumnAutoSalesPosDetail = {
  item_code: string
  account: string
  name: string
  price_unit: number
  quantity: number
  uom: string
  tax: string
  region: string
  brand: string
  outlet: string
  created_at: string
  created_by: string
}

// data response
export type dataResponseJournalHead = baseResponseDataType &
  IListColumnJournalHeader & {
    journal_id: number
  }

export type dataResponseJournalDetail = baseResponseDataType &
  IListColumnJournalDetail & {
    id_journal_header: number
    move_id: number
    region_credit: string
    brand_credit: string
    outlet_credit: string
    product_code_credit: string
    item_code_credit: string
  }

export type dataResponseHrPcDetail = baseResponseDataType &
  IListColumnHrPcTrxDetail & {
    id_journal_header: number
    move_id: number
  }

export type dataResponseAutoSalesPosDetail = baseResponseDataType &
  IListColumnAutoSalesPosDetail & {
    id_journal_header: number
    move_id: number
  }

export type dataResponseJournal = IListColumnJournal &
  baseResponseDataType & {
    company_id: number
  }

//all response
export type IListResponseJournalHead = baseResponseType & {
  data: dataResponseJournalHead[]
}

export type IListResponseJournalDetail = baseResponseType & {
  data: dataResponseJournalDetail[]
}

export type IListResponseHrPcDetail = baseResponseType & {
  data: dataResponseHrPcDetail[]
}

export type IListResponseAutoSalesPosDetail = baseResponseType & {
  data: dataResponseAutoSalesPosDetail[]
}

export type IListResponseJournal = baseResponseType & {
  data: dataResponseJournal[]
}

//query params for table
export type IListParamsHeaderJournal = baseParams & queryParamsJournalHead
export type IListParamsDetailJournal = baseParams & queryParamsJournalDetail
export type IListParamsHrPcDetailJournal = baseParams & queryParamsJournalHrPcDetail
export type IListParamsAutoSalesPosDetailJournal = baseParams & queryParamsAutoSalesPosDetail
export type IListParamsJournal = queryParamsJournal & {
  page?: number
  pageSize?: number
}

//query params
export type queryParamsJournalHead = {
  id?: string | string[]
  idOdoo?: number | any
  source?: string
  nameTrx?: string
  dateTrxFrom?: string
  dateTrxTo?: string
  number?: string
  vendor?: string
  sitesCode?: string
  journalName?: string
  errorMessage?: string
  isSend?: boolean | string
  createdAtFrom?: string
  createdAtTo?: string
  createdBy?: string
}

export type queryParamsJournalHrPcTrxHead = {
  id?: string | string[]
  idOdoo?: number | any
  source?: string
  nameTrx?: string
  dateTrxFrom?: string
  dateTrxTo?: string
  number?: string
  sitesCode?: string
  journalName?: string
  errorMessage?: string
  isSend?: boolean | string
  createdAtFrom?: string
  createdAtTo?: string
  createdBy?: string
}

export type queryParamsJournalDetail = {
  idJournalHeader?: string | string[]
  amount?: number | any
  region?: string
  brand?: string
  outlet?: string
  isStockOpnamePlus?: boolean
  productCode?: string
  itemCode?: string
  createdAtFrom?: string
  createdAtTo?: string
  createdBy?: string
}

export type queryParamsJournalHrPcDetail = {
  idJournalHeader?: string | string[]
  region?: string
  brand?: string
  outlet?: string
  accountCodeDebit?: string
  accountCodeCredit?: string
  amountDebit?: number | any
  amountCredit?: number | any
  createdAtFrom?: string
  createdAtTo?: string
  createdBy?: string
}

export type queryParamsAutoSalesPosDetail = {
  idJournalHeader?: string | string[]
  account?: string
  name?: string
  region?: string
  brand?: string
  outlet?: string
  tax?: string
  itemCode?: string
  uom?: string
  quantity?: number | any
  priceUnit?: number | any
  createdAtFrom?: string
  createdAtTo?: string
  createdBy?: string
}

export type queryParamsJournal = {
  idOdooAccountJournal?: number | any
  name?: string
  code?: string
  type?: string
  sitesCode?: string
}

export type payloadUploadBulk = {
  file: File[]
  title: string
}
