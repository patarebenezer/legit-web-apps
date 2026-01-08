import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IParamsSubmitReturnCategory {
  goodsReceivePurchaseOrderId: string
  productReturns: Array<{
    goodsReceivePurchaseOrderProductId: string
    qty: number
    returnCategory: string
    documents: Array<{
      documentUrl: string
      documentType: string
      documentThumbnailUrl: string
    }>
  }>
}

export interface IPropsListGoodReceive {
  limit: number
  orderBy: string
  pageIndex: number
  sortBy: string
  purchaseOrderCode?: string
  goodsReceiveCode?: string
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
  goodsReceivePurchaseOrderId: string
  goodsReceivePurchaseOrderReturnId: string
  purchaseOrderCode: string
  goodsReceiveCode: string
  goodsReceiveReturnCode: string
  deliveryDate: string
  originMasterWarehouseName: string
  notes: string
  supplierName: string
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
  documents: Array<{
    documentUrl: string
    documentType: string
    documentThumbnailUrl: string
  }>
}

export type ITypeProductList = {
  goodsReceivePurchaseOrderProductId: string
  bucketCode: string
  expiredDate: string
  qtyBucket: number
  qtyReceived: number
  productCode: string
  productName: string
  unitOfMeasure: string
  goodsReceivePurchaseOrderReturnId: string
  purchaseOrderProductId: string
  goodsReceivePurchaseOrderId: string
  isHasExpiredDate: boolean
  qtyReturned: number
  persona: string | null
  actualQtyReceived: number
  status: string
}

export type TParamsExpDateProduct = {
  purchaseOrderProductId: string
  goodsReceivePurchaseOrderId: string
  bucketCode?: string
}

export type IApiProductList = { data: ITypeProductList[] }
export type IApiProductListMutation = { data: { data: ITypeProductList[] } }

export type TListExpDate = {
  goodsReceivePurchaseOrderProductId: string
  expiredDate: string
  qtyAvailable: number
}
export type TMutationExpDate = { data: { data: TListExpDate[] } }

export interface IReturnListForm {
  reason: IListReason | null
  qty: number | null
  isDoneSubmit: boolean
  expDate: TListExpDate | null
  isUpdated?: boolean
  goodsReceivePurchaseOrderReturnProductReturnId?: string
  documents: Array<{
    src: string
    file: File | null
    isAlreadyUploaded: boolean
    imageId: string | null
  }>
}
export interface IProductListForm {
  goodsReceivePurchaseOrderProductId: string
  isUpdated: boolean
  returnList: IReturnListForm[]
}

export type IForm = {
  grNumber: IListGrNumberDropdown | null
  poNumber: IListPoNumberDropdown | null
  productList: IProductListForm[]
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
  unitOfMeasure: string
  documents: Array<{
    documentUrl: string
    documentType: string
    documentThumbnailUrl: string
  }>
}

export type IPropsDropdownPoNumber = {
  purchaseOrderNumber: string
  sites?: string
}

export type IListPoNumberDropdown = {
  purchaseOrderId: string
  purchaseOrderNumber: string
}

export type IApiResponsePoNumberDropdown = {
  data: { data: IListPoNumberDropdown[] }
}

export type IListGrNumberDropdown = {
  goodsReceivePurchaseOrderId: string
  goodsReceiveCode: string
  persona: string
}

export type IApiGRdropdown = {
  data: IListGrNumberDropdown[]
}

export type IParamsSubmitProcess = {
  goodsReceivePurchaseOrderId: string
}

export type IListReason = {
  masterReasonId: string
  code: string
  name: string
}

export type IApiReasonResponse = {
  reasons: IListReason[]
}

export type ITypeDetailProduct = {
  goodsReceivePurchaseOrderProductId: string
  goodsReceivePurchaseOrderReturnProductReturnId: string
  purchaseOrderNumber: string
  qty: number
  returnCategory: string
  expiredDate: string
  documents: Array<{
    documentUrl: string
    documentType: string
    documentThumbnailUrl: string
  }>
}

export type IApiDetailProduct = {
  status: number
  data: {
    data: ITypeDetailProduct[]
  }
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
      qtyOutstanding: number
      isHasExpiredDate: boolean
      nonInventoryProductId: string
      productType: string
      qtyPurchaseOrderTolerance: number
      qtyOutstandingTolerance: number
      qtyActual: number
    }>
  }
}

export type IPropsGetDropdownGrNumber = {
  purchaseOrderId: string
  sites?: string
}

export type TApiDetailInformation = {
  data: {
    purchaseOrderId: string
    purchaseOrderCode: string
    deliveryDate: string
    receiveDate: string
    originMasterWarehouseName: string
    purchaseOrderStatus: string
    supplierName: string
    goodsReceiveCode: string
    persona: string
    isMaintainExpiredDate: boolean
  }
}
