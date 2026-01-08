export interface IPropsListProductCode {
  code?: string
  description?: string
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
}
export type TPropsListCoa = {
  search?: string
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
}

export interface IPropsAdd {
  dynamicRoute: string
}

export type IListProductCode = {
  masterProductCodeId: string
  code: string
  description: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListProductCode>
}

export interface IPropsAddProductCode {
  code: string | null
  description: string | null
  incomeAccountId: number
  expenseAccountId: number
  stockValuationAccountId: number
}

export type IPropsUpdateProductCode = {
  code: string | null
  description: string | null
  incomeAccountId: number
  expenseAccountId: number
  stockValuationAccountId: number
}

export interface IAddProductCodeFormInput {
  code: string | null
  description: string | null
  coaIncome: TListCoa | null
  coaExpense: TListCoa | null
  coaValuation: TListCoa | null
}

export interface IDetailProductCodeFormInput {
  code: string | null
  description: string | null
}

export interface IUpdateProductCodeFormInput {
  code: string | null
  description: string | null
  coaIncome: TListCoa | null
  coaExpense: TListCoa | null
  coaValuation: TListCoa | null
}

export type FileProp = {
  name: string
  type: string
  size: number
}

export type TListCoa = {
  companyCode: string
  code: string
  name: string
  id: number
}

export type IApiResponseCoa = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: TListCoa[]
}

export type TAccountsList = {
  id: number
  type: string
  code: string
  name: string
}

export type TApiResponseDetail = {
  data: {
    data: {
      masterProductCodeId: string
      code: string
      description: string
      accounts: TAccountsList[]
    }
  }
}
