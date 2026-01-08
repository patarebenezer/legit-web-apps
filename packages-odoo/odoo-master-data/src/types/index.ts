// type for baseresponse
export type baseResponseType = {
  code: number
  message: string
  success: boolean
  totalFilter: number
}

export type baseResponseDataType = {
  id: number
  created_by: number
  created_at: number
  updated_by: string
  updated_at: string
}

//type for base params
export type baseParamsType = {
  page: number
  pageSize: number
}
// type for column table
export type IListColumnCompany = {
  id_odoo_company: number
  code: string
  name: string
}

export type IListColumnPartner = {
  id_odoo_partner: number
  code: string
  name: string
  ref: string
}

export type IListColumnProductCategory = {
  id_odoo_category: number
  name: string
}

export type IListColumnProduct = {
  id_odoo_product: number
  name: string
  code: string
  categ_id: number
  uom_id: number
}

export type IListColumnAnalyticAccount = {
  id_odoo_analytic_account: number
  code: string
  name: string
  company_name: string
  plan_name: string
}

export type IListColumnAnalyticPlan = {
  name: string
  company_name: string
}

export type IListColumnJournal = {
  id_odoo_account_journal: number
  code: string
  name: string
  type: string
  company_name: string
}

export type IListColumnAccount = {
  id_odoo_account: number
  code: string
  name: string
  account_type: string
  company_name: string
}

export type IListColumnWarehouse = {
  id_odoo_warehouse: number
  code: string
  name: string
  partner_name: string
  company_name: string
}

export type IListColumnTax = {
  id_odoo: number
  name: string
  amount_type: string
  amount: number
  active: boolean
}

export type IListColumnPaymentTerms = {
  id_odoo: number
  name: string
  company_name: string
  active: boolean
}

export type IListColumnUom = {
  id_odoo: number
  name: string
  active: boolean
}

export type IListColumnReason = {
  id?: number
  code?: string
  coa?: string
  reason?: string
  active?: boolean
}

// type params for data table

export type IListParamsCompany = baseParamsType & queryParamsCompany
export type IListParamsPartner = baseParamsType & queryParamsPartner
export type IListParamsProductCategory = baseParamsType & queryParamsProductCateg
export type IListParamsProduct = baseParamsType & queryParamsProduct
export type IListParamsAnalyticAccount = baseParamsType & queryParamsAnalyticAccount
export type IListParamsAnalyticPlan = baseParamsType & queryParamsAnalyticPlan
export type IListParamsJournal = baseParamsType & queryParamsJournal
export type IListParamsAccount = queryParamsAccount
export type IListParamsWarehouse = baseParamsType & queryParamsWarehouse
export type IListParamsTax = baseParamsType & queryParamsTax
export type IListParamsPaymentTerms = baseParamsType & queryParamsPaymentTerms
export type IListParamsUom = baseParamsType & queryParamsUom
export type IListParamsReason = baseParamsType & queryParamsReason

// type data response
export type dataResponseCompany = IListColumnCompany & baseResponseDataType
export type dataResponsePartner = IListColumnPartner & baseResponseDataType
export type dataResponseProductCateg = IListColumnProductCategory & baseResponseDataType

export type dataResponseProduct = IListColumnProduct &
  baseResponseDataType & {
    standard_price: number
    list_price: number
  }

export type dataResponseAnalyticAccount = IListColumnAnalyticAccount &
  baseResponseDataType & {
    company_id: number
    plan_id: number
  }

export type dataResponseAnalyticPlan = IListColumnAnalyticPlan & baseResponseDataType

export type dataResponseJournal = IListColumnJournal &
  baseResponseDataType & {
    company_id: number
  }

export type dataResponseAccount = IListColumnAccount &
  baseResponseDataType & {
    company_id: number
    reconcile: boolean
  }

export type dataResponseWarehouse = IListColumnWarehouse &
  baseResponseDataType & {
    lot_stock_id: number
    partner_id: number
    company_id: number
  }

export type dataResponseTax = IListColumnTax &
  baseResponseDataType & {
    company_id: number
  }

export type dataResponsePaymentTerms = IListColumnPaymentTerms &
  baseResponseDataType & {
    company_id: number
  }

export type dataResponseUom = IListColumnUom &
  baseResponseDataType & {
    uom_type: string
  }

export type dataResponseReason = IListColumnReason &
  baseResponseDataType & {
    descirption: string
  }

export type IListResponsePaymentTerms = baseResponseType & {
  data: dataResponsePaymentTerms[]
}
// all response
export type IListResponseCompany = baseResponseType & {
  data: dataResponseCompany[]
}

export type IListResponsePartner = baseResponseType & {
  data: dataResponsePartner[]
}

export type IListResponseProductCateg = baseResponseType & {
  data: dataResponseProductCateg[]
}

export type IListResponseProduct = baseResponseType & {
  data: dataResponseProduct[]
}

export type IListResponseAnalyticAccount = baseResponseType & {
  data: dataResponseAnalyticAccount[]
}

export type IListResponseJournal = baseResponseType & {
  data: dataResponseJournal[]
}

export type IListResponseAccount = baseResponseType & {
  data: dataResponseAccount[]
}

export type IListResponseWarehouse = baseResponseType & {
  data: dataResponseWarehouse[]
}

export type IListResponseTax = baseResponseType & {
  data: dataResponseTax[]
}

export type IListResponseUom = baseResponseType & {
  data: dataResponseUom[]
}

export type IListResponseReason = baseResponseType & {
  data: dataResponseReason[]
}

// query params url
export type queryParamsCompany = {
  idOdooCompany?: number | any
  code?: string
  name?: string
}

export type queryParamsPartner = {
  idOdooPartner?: number | any
  code?: string
  name?: string
  ref?: string
}

export type queryParamsProductCateg = {
  idOdooProductCategory?: number | any
  name?: string
}

export type queryParamsProduct = {
  idOdooProduct?: number | any
  name?: string
  code?: string
  categId?: number | any
  uomId?: number | any
}

export type queryParamsAnalyticAccount = {
  idOdooAnalyticAccount?: number | any
  code?: string
  name?: string
  sitesCode?: string
  planName?: string
}

export type queryParamsAnalyticPlan = {
  name?: string
  sitesCode?: string
}

export type queryParamsJournal = {
  idOdooAccountJournal?: number | any
  name?: string
  code?: string
  type?: string
  sitesCode?: string
}

export type queryParamsAccount = {
  page?: number | any
  pageSize?: number | any
  idOdooAccount?: number | any
  code?: string
  name?: string
  accountType?: string
  sitesName?: string
}

export type queryParamsWarehouse = {
  idOdooWarehouse?: number | any
  code?: string
  name?: string
  vendor?: string
  sitesCode?: string
}

export type queryParamsTax = {
  idOdoo?: number | any
  name?: string
  amountType?: string
  amount?: number | any
  active?: boolean
}

export type queryParamsPaymentTerms = {
  idOdoo?: number | any
  name?: string
  sitesCode?: string
  active?: boolean
}

export type queryParamsUom = {
  idOdoo?: number | any
  name?: string
  active?: boolean
}

export type queryParamsReason = {
  code?: string
  coa?: string
  reason?: string
  active?: boolean
}

export type bodyParamsCreateReason = {
  code: string
  coa: string
  reason: string
  description?: string
  createdBy: string
}

export type bodyParamsUpdateReason = {
  id: number | any
  code?: string
  coa?: string
  reason?: string
  active?: boolean
  description?: string
  createdBy: string
}
