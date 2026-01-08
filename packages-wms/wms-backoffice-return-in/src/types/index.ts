import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListReturnIn {
  limit: number
  orderBy: string
  pageIndex: number
  sortBy: string
  transferReturnCode?: string
  deliveryDateStart?: Date
  deliveryDateEnd?: Date
  originMasterWarehouseName?: string
  destinationMasterWarehouseName?: string
  notes?: string
  transferRequestStatus?: string
  sourceCode?: string
  sites?: string
}

export type IListReturnIn = {
  transferRequestId: string
  transferRequestCode: string
  deliveryDate: string
  originMasterWarehouseName: string
  destinationMasterWarehouseName: string
  notes: string | null
  transferRequestStatus: string
  transferOutCode: string
  transferReturnId: string
  transferReturnCode: string
  sourceCode: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListReturnIn>
}

export interface IPropsRegisterReturnInFormInput {
  qtyBucket: number | ''
  qtyReceived: number | ''
  qtyNotReceived: number | ''
  documents: Array<{
    src: string
    file: File | null
    isAlreadyUploaded: boolean
    imageId: string
  }>
}

export type TRegisterReturnInFormInputWithAdjustableExpiredDate = {
  receiving: Array<{
    transferReturnInventoryTempId?: string
    qtyReceived: number | ''
    qtyBasket: number | ''
    expiredDate: Partial<TListExpiredDate> | null
    documents: Array<{
      src: string
      file: File | null
      isAlreadyUploaded: boolean
      imageId: string | null
    }>
  }>
}

export type IPropsAddReturnIn = {
  sites?: string
  transferInInventoryId: string
  transferReturnId: string
  productInventoryId: string
  masterProductId: number
  qtyBucket: number
  qtyReceived: number
  qtyNotReceived: number
  documents: Array<{
    documentUrl: string
    documentType: string
    documentThumbnailUrl: string
  }>
}

export type TParamsSaveTemp = {
  tempList: Omit<IPropsAddReturnIn, 'sites'>[]
}

export type TApiDetailReturnInResponse = {
  data: {
    transferRequestId: string
    transferRequestCode: string
    deliveryDate: string
    originMasterWarehouse: {
      masterWarehouseId: number
      masterWarehouseCode: string
      masterWarehouseName: string
      persona: string | null
      isMaintainExpiredDate: boolean | null
    }
    destinationMasterWarehouse: {
      masterWarehouseId: number
      masterWarehouseCode: string
      masterWarehouseName: string
      persona: string | null
      isMaintainExpiredDate: boolean | null
    }
    notes: string
    transferRequestStatus: string
    notesDate: string | null
    notesBy: string | null
    transferOutId: string
    transferOutCode: string
    transferReturnId: string
    transferReturnCode: string
  }
  persona: string
}

export type TParamsGetListTempSubmittedInventory = {
  transferInInventoryId: string
  transferReturnId: string
}

export type TApiListTempSubmittedInventoryResponse = {
  data: Array<{
    transferReturnInventoryTempId: string
    productInventoryId: string
    qtyReceived: number
    qtyBucket: number
    expiredDate: string | null
    transferReturnInventoryDocument: Array<{
      documentUrl: string
      documentType: string
      documentThumbnailUrl: string
    }>
  }>
}

export type TListTempSubmittedInventory = TApiListTempSubmittedInventoryResponse['data'][number]

export type TApiProductListResponse = {
  data: Array<{
    transferReturnInventoryId: string
    reason: string
    product: number
    qtyReturn: number
    unitOfMeasure: string
    productInventoryId: string
    expiredDate: string
    transferInInventoryId: string
    productName: string
    qtyReceived: number
    transferReturnInventoryDocument: Array<{
      documentUrl: string
      documentType: string
      documentThumbnailUrl: string
    }>
    productCode: string
    isHasExpiredDate: boolean
    masterProductId: number
  }>
}

export type TProductList = TApiProductListResponse['data'][number]

export type TApiListExpiredDateResponse = {
  data: Array<{
    productInventoryId: string
    qty: number
    expiredDate: string
  }>
}

export type TListExpiredDate = TApiListExpiredDateResponse['data'][number]

export type IApiReturnInInventoryDetailResponse = {
  data: {
    expiredDate: string
    productName: string
    productCode: string
    unitOfMeasure: string
    baseUnitOfMeasure: string
    qtyReturn: number
    documents: Array<{
      documentUrl: string
      documentType: string
      documentThumbnailUrl: string
    }>
    transferReturnCode: string
    qtyUnreceived: number
    qtyReceived: number
    qtyBasket: number | null
  }
}

export type IApiInventoryQrResponse = {
  data: {
    qrCode: string
    basketCode: string
  }
}

export type TApiGetPrintDataForTempSubmittedInventoryResponse = {
  data: {
    qrCode: string
    basketCode: string
    qrCodeValue: string
  }
}
