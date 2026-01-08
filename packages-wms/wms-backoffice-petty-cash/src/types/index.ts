import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListPettyCash {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
  amount?: number | null
  code?: string | null
  reason?: string | null
  submitDateFrom?: string | null
  submitDateTo?: string | null
  warehouse?: string | null
  sites?: string
}

export type ITypeListTable = {
  code: string
  createdAt: string
  warehouse: string
  reason: string
  amount: number
  pettyCashId: string
}

export type IApiResponseList = {
  numberOfPages: number
  pageIndex: number
  total: number
  data: ITypeListTable[]
}

export type IApiResponseListAdditionalInfo = {
  warehouseCode: string
  warehouseName: string
  managementCode: string
  managementName: string
  brandCode: string
  brandName: string
}

export type IListReason = {
  id: number
  code: string
  reason: string
  coa: string
  description: string
}

export type IApiReasonResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListReason[]
}

export type IForm = {
  reason: IListReason | null
  amount: number
  description: string
  warehouse: TListWarehoue | null
  documents: Array<{
    src: string
    file: File | null
  }>
}

export type IParamsSubmit = {
  externalReasonId: number
  description: string
  amount: number
  documents: Array<{
    documentUrl: string
    documentType: string
    documentThumbnailUrl: string
  }>
}

export type IApiResponseDetail = {
  pettyCashId: string
  code: string
  createdAt: string
  warehouseCode: string
  warehouseName: string
  reason: string
  amount: number
  managementCode: string
  managementName: string
  brandCode: string
  brandName: string
  description: string
  documents: Array<{
    documentUrl: string
    documentType: string
    documentThumbnailUrl: string
  }>
}

export type TParamsWarehouseById = {
  sites?: string
  search?: string
}

export type TListWarehoue = {
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
  masterWarehouseAddress: string
  persona: string
  isMaintainExpiredDate: boolean
}

export type TApiWarehouseById = { data: TListWarehoue[] }

export type TExportPettyCash = {
  code?: string
  submitDateFrom?: string
  submitDateTo?: string
  warehouse?: string
  reason?: string
  amount?: number
  sites?: string
}
