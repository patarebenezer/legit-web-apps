import type { Dayjs } from 'dayjs'
import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListTransferIn {
  sites?: string
  search?: string
  deliveryDateEnd?: Date | null
  deliveryDateStart?: Date | null
  destinationMasterWarehouseName?: string | null
  originMasterWarehouseName?: string | null
  transferOutCode?: string | null
  transferInCode?: string | null
  transferRequestCode?: string | null
  transferRequestStatus?: string | null
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
}

export type IListTransferIn = {
  transferRequestId: string
  transferRequestCode: string
  deliveryDate: string
  originMasterWarehouseName: string
  destinationMasterWarehouseName: string
  notes: string | null
  transferRequestStatus: string
  transferOutCode: string
  transferInCode: string
  transferOutId: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListTransferIn>
}

export interface IPropsRegisterTransferInFormInput {
  qtyBucket: number | ''
  qtyReceived: number | ''
  documents: Array<{
    src: string
    file: File | null
    isAlreadyUploaded: boolean
    imageId: string | null
  }>
  returnList: Array<{
    reason: IListReason | null
    expiredDate: string | null
    qty: number | ''
    documents: Array<{
      src: string
      file: File | null
      isAlreadyUploaded: boolean
      imageId: string | null
    }>
  }>
}

export interface IPropsRegisterTransferInFormInputWithAdjustableExpiredDate {
  receiving: Array<{
    transferInInventoryTempId?: string
    /** @default undefined */
    isReaccepted?: boolean
    isSubmitted?: boolean
    expiredDate: Dayjs | null
    qtyBucket: number | ''
    qtyReceived: number | ''
    documents: Array<{
      src: string
      file: File | null
      isAlreadyUploaded: boolean
      imageId: string | null
    }>
  }>
  returnList: Array<{
    reason: IListReason | null
    expiredDate: string | null
    qty: number | ''
    documents: Array<{
      src: string
      file: File | null
      isAlreadyUploaded: boolean
      imageId: string | null
    }>
  }>
}

export type TPropsAddTransferIn = {
  sites?: string
  transferInInventoryId: string | null
  transferOutId: string
  productInventoryId: string
  expiredDate: string
  masterProductId: number
  productId?: number
  qtyBucket: number
  qtyReceived: number
  qtyNotReceived: number
  documents: Array<{
    documentUrl: string
    documentType: string
    documentThumbnailUrl: string
  }>
  returnList: Array<{
    reason: string
    qty: number
    documents: Array<{
      documentUrl: string
      documentType: string
      documentThumbnailUrl: string
    }>
  }>
}

export type IApiRegisterTransferInResponse = {
  data: {
    transferInInventoryId: string
  }
}

export type TParamsTransferInSaveTemp = TPropsAddTransferIn

export type TApiSaveTempResponse = {
  transferInInventoryTempId: string
}

export type TApiDetailTransferInResponse = {
  data: {
    transferRequestId: string
    transferRequestCode: string
    transferInCode: string
    deliveryDate: string
    actualDate: string | null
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
    notes: string | null
    transferRequestStatus: string
    notesDate: string | null
    notesBy: string | null
    transferOutId: string
    transferOutCode: string
    qtyPackage: number
  }
  persona: string
}

export type TApiTransferInGetListSubmittedTempDataResponse = {
  data: Array<{
    transferInInventoryTempId: string
    transferRequestId: null
    transferRequestCode: null
    expiredDate: string
    productName: null
    productCode: null
    unitOfMeasure: null
    baseUnitOfMeasure: null
    qtyShipped: null
    documents: Array<{
      documentUrl: string
      documentType: string
      documentThumbnailUrl: string
    }>
    transferOutCode: null
    qtyUnreceived: null
    qtyReceived: number
    qtyBasket: number
    returnList: null
    isReaccept: boolean | null
  }>
}

export type IProductList = {
  productId?: number
  unitPrice: number
  unitOfMeasure: string
  qtyReturn: number
  productInventoryId?: string
  expiredDate: string
  qtyShipped: number
  transferInInventoryId: string | null
  productName: string
  qtyReceived: number
  productCode: string
  qtyNotReceived: number
  isHasExpiredDate: boolean
  transferOutInventoryId: string
  masterProductId: number
  reaccept: boolean
  basketCode: string
  qtyOutstanding: number
  newProductInventoryId: string | null
}

export type TParamsGetProductList = {
  transferOutId: string
  sites?: string
}

export type IApiProductListTransferInResponse = {
  data: IProductList[]
}

export type IApiTransferInInventoryDetailResponse = {
  data: {
    transferRequestId: string
    transferRequestCode: string
    expiredDate: string
    productName: string
    productCode: string
    unitOfMeasure: string
    baseUnitOfMeasure: string
    qtyShipped: number
    documents: Array<{
      documentUrl: string
      documentType: string
      documentThumbnailUrl: string
    }>
    transferOutCode: string
    qtyUnreceived: number
    qtyOutstanding: number
    qtyReceived: number
    qtyBasket: number
    returnList: Array<{
      expiredDate: string
      reason: string
      qtyReturn: number
      documents: Array<{
        documentUrl: string
        documentType: string
        documentThumbnailUrl: string
      }>
    }>
  }
}

export type IApiInventoryQrResponse = {
  data: {
    qrCode: string
    basketCode: string
  }
}

export type IListReason = {
  masterReasonId: string
  code: string
  name: string
}

export type IApiReasonResponse = {
  reasons: IListReason[]
}

export type IApiScanDoNumberResponse = {
  data: {
    transferRequestId: string
    transferRequestCode: string
    deliveryDate: string
    actualDate: string
    originMasterWarehouse: {
      masterWarehouseId: number
      masterWarehouseCode: string
      masterWarehouseName: string
      persona: string | null
    }
    destinationMasterWarehouse: {
      masterWarehouseId: number
      masterWarehouseCode: string
      masterWarehouseName: string
      persona: string | null
    }
    notes: string
    transferRequestStatus: string
    notesDate: string | null
    notesBy: string | null
    transferOutId: string
    transferOutCode: string
  }
}

export type TParamsScanDoNumber = {
  dONumber: string
  sites?: string
}

export type TApiGetTempInventoryPrintDetailResponse = {
  data: {
    qrCode: string
    basketCode: string
    qrCodeValue: string
  }
}
