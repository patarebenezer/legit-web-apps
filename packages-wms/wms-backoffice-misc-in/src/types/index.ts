import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListMiscIn {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
  mistInNumber?: string | null
  masterWarehouseName?: string | null
  createdDateStart?: Date | null
  createdDateEnd?: Date | null
  itemCode?: string | null
  itemName?: string | null
  expiredDateStart?: Date | null
  expiredDateEnd?: Date | null
  uOM?: string | null
  qty?: string | null
  sites?: string
}

export type IListMiscIn = {
  miscInId: string
  mistInNumber: string
  createdDate: string
  itemCode: string
  itemName: string
  expiredDate: string
  uOM: string
  qty: number
  persona: string
  masterWarehouseName: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListMiscIn>
}

export type IPropsParamsProductList = {
  code: string
  name: string
  sites?: string
  firstMasterWarehouse?: number | null
}

export type IListProduct = {
  productId: number
  productName: string
  productCode: string
  baseUOM: string
  masterProductId: number
}

export type IApiProductResponse = {
  data: IListProduct[]
}

export type IPropsParamsUom = {
  itemId?: number | null
  uOMLevel?: string | null
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
}

export type IListUOM = {
  productId: number
  masterProductId?: number | null
  productName?: string | null
  productType?: null
  unitOfMeasureId?: null
  unitOfMeasureName: string
  uOMLevel?: number | null
  isPurchasedUOM?: boolean | null
  conversionValue: number
}

export type IApiUOMResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListUOM[]
}

export type IPropsProcessMiscIn = {
  productId: number
  sites?: string
  masterWarehouseId?: number
}

export interface IPropsAddMiscIn {
  sites?: string
  masterWarehouseId: number
  productId: number
  qty: number
  price: number
  expiredDate?: string
  reason: string
  qtyBasket: number
  miscInDocumentList: Array<{
    documentUrl: string
    documentType: string
    documentThumbnailUrl: string
  }>
}

export type IApiDetailMiscInResponse = {
  data: {
    miscInId: string
    mistInNumber: string
    createdDate: string
    itemCode: string
    itemName: string
    expiredDate: string
    uOM: string
    qty: number
    price: number
    reason: 'ADJUSTMENT' | 'CONSIGMENT'
    qtyBasket: number
    persona: string
    masterWarehouse: {
      masterWarehouseId: number
      masterWarehouseCode: string
      masterWarehouseName: string
      persona: string | null
      isMaintainExpiredDate: boolean
    }
    miscInDocumentList: Array<{
      miscInDocumentId: string
      documentUrl: string
      documentType: string
      documentThumbnailUrl: string
    }>
  }
}

export type IApiMiscInPrintResponse = {
  data: {
    type: string
    productionDate: string
    expiredDate: string
    qtyUnit: string
    productionUniqueCode: string
    shelfLifeAfterOpen: string
    qtyPrint: number
    qtyPortion: number
    qtyPortionUnit: string
    masterProductName: string
    productName: string
    masterProductCode: string
    unitOfMeasure: string
    batch: number
    productionUniqueCodeText: string
    bucketQty: number
    bucketCode: string
    bucketQRCode: string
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

export type TApiGetListWarehouseResponse = {
  data: Array<{
    masterWarehouseId: number
    masterWarehouseCode: string
    masterWarehouseName: string
    persona: string
    isMaintainExpiredDate: boolean
  }>
}

export type TListWarehouse = TApiGetListWarehouseResponse['data'][number]

export type TParamsGetListWarehouse = {
  sites?: string
  search?: string
}
