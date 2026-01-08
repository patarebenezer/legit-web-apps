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
}

export type IListGoodReceive = {
  purchaseOrderId: string
  purchaseOrderCode: string
  deliveryDate: string
  originMasterWarehouseName: string
  notes: string
  purchaseOrderStatus: string
  supplierName: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListGoodReceive>
}

export type IApiDetailGoodsReceive = {
  data: {
    purchaseOrderId: string
    purchaseOrderCode: string
    deliveryDate: string
    originMasterWarehouseName: string
    notes: string
    purchaseOrderStatus: string
    supplierName: string
    goodsReceiveCode: string | null
    products: Array<{
      documents: Array<{
        documentUrl: string
        documentType: string
        documentThumbnailUrl: string
      }>
      expiredDate: string
      qtyBucket: number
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
      gRPOProductId: string | null
    }>
  }
}

export type IProductList = IApiDetailGoodsReceive['data']['products'][0]

export interface IPropsRegisterGoodsReceiveFormInput {
  expiredDate: string
  qtyBucket?: string | number
  qtyReceived?: string | number
  qtyReturn?: string | number
  documents: Array<{
    src: string
    file: File | null
  }>
}

export type IPropsReturnGoodsReceiveFormInput = {
  expiredDate: string
  qtyReceived?: string | number
  documents: Array<{
    src: string
    file: File | null
  }>
  returnList: Array<{
    qtyReturn?: string | number
    reason: IListReason | null
  }>
}

export type IPropsGetDetailGoodsReceive = {
  purchaseOrderId: string
  masterProductId?: number
}

export type IPropsAddGoodsReceive = {
  purchaseOrderId: string
  purchaseOrderProductId: string
  expiredDate: string
  productId: number
  qtyBucket: number
  qtyReceived: number
  qtyReturn: number
  documents: Array<{
    documentUrl: string
    documentType: string
    documentThumbnailUrl: string
  }>
}

export type IPropsEditQtyReceivedGoodsReceive = {
  purchaseOrderProductId: string
  productId: number
  diffQty: number
}

export type IPropsReturnGoodsReceive = {
  purchaseOrderProductId: string
  gRPOProductId: string
  returnList: Array<{
    qtyReturn: number
    reason: string
  }>
}

export type IApiSubmittedFormDetailResponse = {
  data: {
    masterProductId: number
    productId: number
    productName: string
    productCode: string
    unitOfMeasure: string
    qtyPurchaseOrder: number
    qtyReceived: number
    qtyOutstanding: number
    qtyReturn: number
    qtyBucket: number
    goodsReceivePurchaseOrderProductId: string
    bucketCode: string
    expiredDate: string
    version: number
    qrCode: string
    documents: Array<{
      documentUrl: string
      documentType: string
      documentThumbnailUrl: string
    }>
    returns: Array<{
      goodsReceivePurchaseOrderProductReturnId: string
      qtyReturn: number
      reason: string
    }>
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

export type ITypeProducts = {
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
  gRPOProductId: string
}

export type IApiPrintResponse = {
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
    products: ITypeProducts[]
  }
}
