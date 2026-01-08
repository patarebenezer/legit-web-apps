import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListMiscOut {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
  mistOutNumber?: string | null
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

export type IListMiscOut = {
  miscOutId: string
  mistOutNumber: string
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
  data: Array<IListMiscOut>
}

export type IPropsParamsProductList = {
  code: string
  name: string
  sites?: string
  firstMasterWarehouse?: number | null
}

export type IPropsParamsUom = {
  itemId?: number | null
  uOMLevel?: string | null
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
}

export type TApiGetListStockLocationResponse = {
  data: Array<{
    warehouseId: number
    warehouseName: string
    warehouseLocation: string
    warehouseLocationName: string
    warehouseTypeId: number
  }>
}

export type TListStockLocation = TApiGetListStockLocationResponse['data'][number]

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

export interface IAddMiscOutFormValues {
  warehouse: TListStockLocation | null
  reason: IListReason | null
  item: IListProduct | null
  uom: IListUOM | null
  expiredDate: any
  price: number | null
  qty: number | null
  documents: Array<{ src: string; file: File | null }>
}

export type IPropsProcessMiscOut = {
  productId: number
  warehouseTypeLocation?: string
  sites?: string
  masterWarehouseId?: number
}

export type TApiProcessMiscOutResponse = {
  data: {
    isHasExpiredDate: boolean
    price: number
    productInventoryList: Array<{
      productInventoryId: string
      expiredDate: string
    }>
  }
}

export interface IPropsAddMiscOut {
  sites?: string
  notes: string
  masterWarehouseId: number
  productId: number
  qty: number
  price: number
  expiredDate: string
  reason: string
  productInventoryId?: string
  warehouseTypeLocation: string
  miscOutDocumentList: Array<{
    documentUrl: string
    documentType: string
    documentThumbnailUrl: string
  }>
}

export type ITypeProductInventoryList = {
  productInventoryId: string
  expiredDate: string
}

export type IListResProcess = {
  data: {
    isHasExpiredDate: boolean
    price: number
    productInventoryList: ITypeProductInventoryList[]
  }
}

export type IApiResponseProcess = {
  data: {
    isHasExpiredDate: boolean
    price: number
    productInventoryList: ITypeProductInventoryList[]
  }
}

export type IApiDetailMiscOutResponse = {
  data: {
    miscOutId: string
    mistOutNumber: string
    createdDate: string
    itemCode: string
    itemName: string
    expiredDate: string
    uOM: string
    qty: number
    price: number
    reason: string
    persona: string
    qtyBasket: number
    notes: string
    masterWarehouse: {
      masterWarehouseId: number
      masterWarehouseCode: string
      masterWarehouseName: string
      persona: string | null
      isMaintainExpiredDate: boolean
    }
    miscOutDocumentList: Array<{
      miscInDocumentId: string
      documentUrl: string
      documentType: string
      documentThumbnailUrl: string
    }>
  }
}

export type IFormValuesFirstPage = {
  item: IListProduct | null
  uom: IListUOM | null
  priceUnit: string
  expiredDate: ITypeProductInventoryList | null
  reason: IListReason | null
  qtyReceiving: string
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

export type TApiScanBasketResponse = {
  data: {
    productInventoryId: string
    productId: number
    type: string
    productionDate: string
    expiredDate: string | null
    qtyUnit: string
    productionCode: string
    productionUniqueCode: string
    productName: string
    productCode: string
    masterProductName: string
    unitOfMeasure: string
    qty: number
    batch: number
    productConversionId: string | null
    location: string
    warehouseTypeId: number
    warehouseTypeLocation: string
    isRegistered: boolean | null
    isHasExpiredDate: boolean | null
    qtyRequest: number | null
    qtyPicked: number | null
    qtyAvailable: number | null
    productInventoryBucketId: string
    masterWarehouse: {
      masterWarehouseId: number
      masterWarehouseCode: string
      masterWarehouseName: string
      persona: string
      isMaintainExpiredDate: boolean
    }
  }
}

export type TParamsGetListWarehouse = {
  sites?: string
  search?: string
}

export type TParamsGetListStockLocation = {
  search?: string
  masterWarehouseId?: number | null
}

export type TParamsGetMiscOutInventory = {
  basketCode: string
  warehouseId: number
}
