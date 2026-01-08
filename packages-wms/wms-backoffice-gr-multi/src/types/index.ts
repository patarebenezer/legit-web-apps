import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListGoodReceive {
  limit: number
  orderBy: string
  pageIndex: number
  sortBy: string
  purchaseOrderCode?: string
  deliveryDateStart?: Date
  deliveryDateEnd?: Date
  originMasterWarehouseName?: string
  supplierName?: string
  notes?: string
  status?: string
  sites?: string
}

export type IListGoodReceive = {
  purchaseOrderId: string
  purchaseOrderCode: string
  deliveryDate: string
  originMasterWarehouseName: string
  notes: string
  purchaseOrderStatus: string
  supplierName: string
  persona: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListGoodReceive>
}

export type IApiDetailGoodsReceiveInformation = {
  data: {
    purchaseOrderId: string
    purchaseOrderCode: string
    deliveryDate: string
    originMasterWarehouseName: string
    notes: string
    purchaseOrderStatus: string
    supplierName: string
    goodsReceiveCode: string
    isCanSubmit: boolean
    persona: string
  }
}

export type ITypeSubRow = {
  productId: number
  productName: string
  productCode: string
  qtyReceived: number
  gRPOProductId: string
  qtyBucket: number
  expiredDate: string
  bucketCode: string
  productType: string
  unitOfMeasure: string
  documents: Array<{
    documentUrl: string
    documentType: string
    documentThumbnailUrl: string
  }>
}

export type ITypeProductList = {
  masterProductId: number
  productId: number
  productName: string
  productCode: string
  purchaseOrderProductId: string
  unitOfMeasure: string
  uomLevel: number
  qtyPurchaseOrder: number
  qtyReceived: number
  isHasExpiredDate: boolean
  qtyOutstanding: number
  qtyOutstandingTolerance: number
  productType: string
  notes: string
  nonInventoryProductId: string
  isMaintainExpiredDate: boolean
  status: string
  savedProducts: ITypeSubRow[]
}

export type IApiDetailProductList = { data: ITypeProductList[] }

export type IFormListProduct = {
  masterProductId: number
  productId: number
  productName: string
  productCode: string
  purchaseOrderProductId: string
  unitOfMeasure: string
  qtyPurchaseOrder: number
  qtyReceived: number
  qtyOutstanding: number
  isHasExpiredDate: boolean
  qtyOutstandingTolerance: number
  uomLevel: number
  productType: string
  nonInventoryProductId: string
  isMaintainExpiredDate: boolean
  notes: string
  status: string
  savedProducts: Array<{
    qtyReceive: number | null
    basket: number | null
    expiredDate: string | null
    isSubmitted: boolean
    goodsReceivePurchaseOrderProductId?: string
    productType?: string
    receiveUom: TListTransferUom | null
    documents: Array<{
      src: string
      file: File | null
      isAlreadyUploaded: boolean
      imageId: string | null
    }>
  }>
}

export type TSubFormValues = IFormListProduct['savedProducts'][number]

export type IForm = {
  purchaseOrderId: string
  productList: IFormListProduct[]
  isCanSubmitState: boolean
}

export type IParamsSubmitTemp = {
  persona: string
  purchaseOrderId: string
  purchaseOrderProductId: string
  expiredDate: string | null
  productId: number
  qtyBucket: number
  qtyReceived: number
  productType: string
  nonInventoryProductId: string
  notes: string
  documents: Array<{
    documentUrl: string
    documentType: string
    documentThumbnailUrl: string
  }>
}

export type IListProductSubmitted = {
  goodsReceivePurchaseOrderProductId: string
  bucketCode: string
  expiredDate: string
  qtyBucket: number
  qtyReceived: number
  productCode: string
  productName: string
  qtyReturned: number
  productType: string
  unitOfMeasure: string
  qtyActual: number
  documents: Array<{
    documentUrl: string
    documentType: string
    documentThumbnailUrl: string
  }>
}

export type IDetailSubmitted = {
  goodsReceivePurchaseOrderId: string
  goodsReceiveCode: string
  deliveryDate: string
  receivedDate: string
  isMaintainExpiredDate: boolean
  products: IListProductSubmitted[]
}

export type IApiSubmitted = {
  data: IDetailSubmitted[]
}

export type IParamsSubmitGr = {
  purchaseOrderId: string
}

export type TApiPrintGrSlipResponse = {
  data: {
    purchaseOrderId: string
    purchaseOrderCode: string
    transactionDate: string
    originMasterWarehouseName: string
    notes: string
    purchaseOrderStatus: string
    supplierName: string
    goodsReceiveCode: string
    printBy: string
    printDate: string
    version: string
    isCanPrintReturn: true
    products: Array<{
      masterProductId: number
      productId: number
      productName: string
      productCode: string
      purchaseOrderProductId: string
      unitOfMeasure: string
      qtyPurchaseOrder: number
      qtyReceived: number
      qtyReturn: number
      qtyActual: number
      qtyOutstanding: number
      isHasExpiredDate: boolean
      nonInventoryProductId: string
      productType: string
      qtyPurchaseOrderTolerance: number
      qtyOutstandingTolerance: number
    }>
  }
}

export type TApiPrintKolipResponse = {
  data: {
    qrCode: string
    bucketCode: string
    purchaseOrderCode: string
    grDate: string
    expiredDate: string
    goodsReceiveCode: string
  }
}

export type TListTransferUom = {
  productId: number
  productName: string
  productCode: string
  unitOfMeasure: string
  conversionValue: number
}

export type TApiResponseTransferUom = { data: TListTransferUom[] }
