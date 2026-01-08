export interface IPropsListCustomer {
  code?: string | null
  name?: string | null
  address?: string | null
  price?: string | null
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
}

export type IListTax = {
  id: number
  id_odoo: number
  name: string
  company_id: number
  company_name: string
  amount_type: string
  amount: number
  active: boolean
  created_by: number
  updated_by: number
  created_at: string
  updated_at: string
}

export type IApiTaxResponse = {
  data: IListTax[]
}

export type IParamsExportData = {
  priceGroupNumber?: number | null
  name?: string | null
  contactNumber?: string | null
  contactName?: string | null
  contactEmail?: string | null
  code?: string | null
  address?: string | null
}

export type IPropsAdd = {
  dynamicRoute: string
}

export type IListCustomer = {
  customerId: number
  code: string
  name: string
  address: string
  masterPriceGroupNumber: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListCustomer>
}

export type IPropsContactCustomer = {
  customerContactId?: string | null
  name: string | null
  phoneNo: string | null
  email: string | null
}

export type IPropsAddCustomer = {
  code: string | null
  name: string | null
  address: string | null
  masterPriceGroupId: string
  externalTaxId: string
  externalTaxCode: string
  externalTaxDesc: string
  externalPaymentTermId: string
  externalPaymentTermCode: string
  externalPaymentTermDesc: string
  accountId: number
  contacts: IPropsContactCustomer[]
}

export type IPropsUpdateCustomer = {
  code: string | null
  name: string | null
  address: string | null
  externalTaxId: string
  externalTaxCode: string
  externalTaxDesc: string
  externalPaymentTermId: string
  externalPaymentTermCode: string
  externalPaymentTermDesc: string
  masterPriceGroupId: string
  accountId: number
  contacts: IPropsContactCustomer[]
}

export type IApiDetailCustomerResponse = {
  data: {
    data: {
      customerId: number
      code: string
      name: string
      address: string
      externalPaymentTermCode: string
      externalTaxCode: string
      masterPriceGroupNumber: number
      accountId: number
      accountCode: string
      accountName: string
      contacts: IPropsContactCustomer[]
    }
  }
}

export type IListPriceGroup = {
  masterPriceGroupId: string
  number: number
  active: boolean
}

export interface IAddCustomerFormInput {
  code: string | null
  name: string | null
  address: string | null
  tax: IListTax | null
  payment: IListTax | null
  priceGroup: null | IListPriceGroup
  coa: TListCoa | null
  contacts: IPropsContactCustomer[]
}

export type IApiListPriceGroup = {
  data: {
    data: IListPriceGroup[]
  }
}

export type FileProp = {
  name: string
  type: string
  size: number
}

export type TPropsListCoa = {
  search?: string
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
}

export type TListCoa = {
  companyCode: string
  code: string
  name: string
  id: number
}

export type TApiResponseCoa = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: TListCoa[]
}
