import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsQueryParamsSalesOrderReturn {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
  salesOrderId?: string
  salesOrderNumber?: string
  customerCode?: string
  customerName?: string
  deliveryDateStart?: Date | null
  deliveryDateEnd?: Date | null
  purchaseOrderNumber?: string | null
  masterWarehouseName?: string
  status?: string
  shippingTrackingNumber?: string
  sites?: string
}

export type IParamsProductList = Array<{
  qty: string
  returnCategory: string
  salesOrderReturnInventoryReturnDocumentList: Array<{
    documentUrl: string
    documentType: string
    documentThumbnailUrl: string
  }>
}>

export type IParamsSubmit = {
  salesOrderOutId: string
  salesOrderOutInventoryId: string
  qtyBasket: string
  salesOrderReturnInventoryReturnList: IParamsProductList
}

export type IListSalesOrder = {
  salesOrderOutId: string
  salesOrderNumber: string
  shippingTrackingNumber: string
  customerCode: string
  customerName: string
  deliveryDate: string
  purchaseOrderNumber: string | null
  masterWarehouseName: string
  status: string
}

export type IApiResponseList = {
  data: Array<IListSalesOrder>
  numberOfPages: number
  pageIndex: number
  total: number
}

export type ITypeListDetail = {
  code: 'string'
  name: 'string'
  expiredDate: 'string'
  uom: 'string'
  qtyPick: number
  qtyReturn: number
}

export type IListReason = {
  masterReasonId: string
  code: string
  name: string
}

export type IApiReasonResponse = {
  reasons: IListReason[]
}

export type IForm = {
  qtyBasket: number | null
  soNumber: IListDropownSalesOut | null
  returnList: Array<{
    reason: IListReason | null
    qty: number | null
    isDoneSubmit: boolean
    documents: Array<{
      src: string
      file: File | null
      isAlreadyUploaded: boolean
      imageId: string | null
    }>
  }>
}

export type IPropsDropdownSearch = {
  search: string
  sites?: string
}

export type IListDropownSalesOut = {
  salesOrderOutId: string
  salesOrderNumber: string
  customerCode: string
  customerName: string
  deliveryDate: string
  purchaseOrderNumber: string
  masterWarehouseName: string
  shippingTrackingNumber: string
  status: string
  salesOrderOutStatus: string
  isStart: boolean
}

export type IApiResponseSalesOut = { data: { data: IListDropownSalesOut[] } }

export type ITypeProductList = {
  salesOrderOutInventoryId: string
  productId: number
  productCode: string
  productName: string
  uOM: string
  qtyPickAndPack: number
  qtyReturn: number
  expiredDate: string
}

export type ITypeDetail = {
  salesOrderReturnId: string
  salesOrderId: string
  salesOrderNumber: string
  purchaseOrderNumber: string
  masterWarehouseId: number
  masterWarehouseName: string
  masterWarehouseCode: string
  customerId: string
  customerCode: string
  customerName: string
  salesDate: string
  deliveryDate: string
  additionalInfo: string
  totalPackage: number
  salesOrderOutStatus: string
  shippingTrackingNumber: string
  qrcode: string
  salesOrderProductList: ITypeProductList[]
}

export type IApiResponseDetail = {
  data: ITypeDetail
}

export type TypeListSoReturn = {
  reason: IListReason | null
  qty: number | null
  expiredDate: string
  isDoneSubmit: boolean
  documents: Array<{
    src: string
    file: File | null
    isAlreadyUploaded: boolean
    imageId: string | null
  }>
}

export type IFormattedAccordion = {
  date: string
  qtyBasket: number
  salesOrderReturnInventoryId: string
  salesOrderReturnInventoryReturnList: TypeListSoReturn[]
}

export type TypeDetailProduct = {
  date: string
  qtyBasket: number
  salesOrderReturnInventoryId: string
  salesOrderReturnInventoryReturnList: Array<{
    qty: string
    returnCategory: string
    expiredDate: string
    salesOrderReturnInventoryReturnDocumentList: Array<{
      documentUrl: string
      documentType: string
      documentThumbnailUrl: string
    }>
  }>
}

export type ITypeDetailProduct = {
  salesOrderId: string
  salesOrderOutInventoryId: string
  qtyBasket: string
  salesOrderReturnInventoryList: TypeDetailProduct[]
}

export type IApiDetailProduct = {
  status: number
  data: {
    data: ITypeDetailProduct
  }
}

export type TDataPrint = {
  shippingTrackingNumber: string
  expiredDate: string
  productionUniqueCode: string
  qtyPrint: number
  masterProductName: string
  productName: string
  masterProductCode: string
  unitOfMeasure: string
  productionUniqueCodeText: string
  bucketQty: number
  bucketCode: string
  bucketQRCode: string
}

export type TApiDataPrint = {
  data: TDataPrint[]
}
