import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListTransferInvestigate {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
  deliveryDate?: string
  destination?: string
  transferInvestigateCode?: string
  origin?: string
  remarks?: string
  status?: string
  transferOutCode?: string
  transferRequestCode?: string
  sites?: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListTransferInvestigate>
}

export type IListTransferInvestigate = {
  transferInvestigateId: string
  transferInvestigateCode: string
  transferRequestCode: string
  deliveryDate: string
  origin: string
  destination: string
  remarks: string
  status: string
  transferOutCode: string
}

export type IPropsParamUpdate = {
  remarks: string
  data: Array<{
    productId: number
    items: Array<{
      qty: number
      reason: string
      notes: string
      reasonId: string
      transferInInventoryId: string | null
      transferOutInventoryId: string | null
      documents: Array<{
        documentUrl: string
        documentType: string
        documentThumbnailUrl: string
      }>
    }>
  }>
}

export type IApiResponseDetail = {
  transferInvestigateId: string
  transferInvestigateCode: string
  deliveryDate: string
  origin: string
  destination: string
  remarks: string
  status: string
  transferOutCode: string
  transferRequestCode: string
  items: IlistInventoriesDetail[]
  isMaintainExpiredDate: boolean
}

export type IlistInventoriesDetail = {
  productId: number
  itemCode: string
  itemName: string
  unitOfMeasure: string
  unreceived: number
  inventories: TInventoriesDetail[]
}

export type TInventoriesDetail = {
  transferInInventoryId: string
  transferOutInventoryId: string
  qty: number
  expiredDate: string
  bucketCode: string
}

export type IApiResponseDetailView = {
  transferInvestigateCode: string
  transferRequestCode: string
  transferOutCode: string
  transferReturnCode: string
  unreceived: number
  status: string
  origin: string
  destination: string
  investigated: Array<{
    transactionNumber: string
    itemCode: string
    itemName: string
    expiredDate: string
    unitOfMeasure: string
    qty: number
    reason: string
    status: string
  }>
  reaccepted: Array<{
    transactionNumber: string
    itemCode: string
    itemName: string
    expiredDate: string
    unitOfMeasure: string
    qty: number
    reason: string
    status: string
  }>
}

export type IListItemView = {
  transactionNumber: string
  itemCode: string
  itemName: string
  expiredDate: string
  unitOfMeasure: string
  qty: number
  reason: string
  status: string
}

export type IFormEdit = {
  items: Array<{
    productId: number
    itemCode: string
    itemName: string
    unitOfMeasure: string
    unreceived: number
    inventoriesExpDate: TInventoriesDetail[]
    itemsInvestigate: Array<{
      qty: string
      reason: IListReason | null
      notes: string
      inventories: TInventoriesDetail | null
      isReasonMo?: boolean
      documents?: Array<{
        src: string
        file: File | null
        isAlreadyUploaded: boolean
        imageId: string | null
      }> | null
    }>
  }>
}

export type IListReason = {
  masterReasonId: string
  code: string
  name: string
  module: string
}

export type IApiReasonResponse = {
  reasons: IListReason[]
}
