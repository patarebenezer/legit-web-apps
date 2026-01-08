import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite
export interface IPropsListSalesOrder {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
}

export interface ISalesTransferDetailForm {
  product?: IListProduct | null
  masterProductId: string
  qtyUnit: string
  unitOfMeasure: IListUOM | null
  unitPrice: ITypePriceProduct | null
  totalPrice: string
}

export type IApiGetListMasterWarehouseIdResponse = {
  data: Array<{
    masterWarehouseId: number
    masterWarehouseCode: string
    masterWarehouseName: string
    persona: string
    isMaintainExpiredDate: boolean
  }>
}

export type IListMasterWarehouseId = IApiGetListMasterWarehouseIdResponse['data'][number]

export type IFormInput = {
  masterWarehouseId: IListMasterWarehouseId | null
  masterWarehouse: IListMasterWarehouse | null
  deliveryDate: string
  poNumber: string | null
  additionalInfo: string
  customer: IListCustomer | null
  salesOrderProductList: ISalesTransferDetailForm[]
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

export interface IPropsListCustomer {
  limit: number
  pageIndex: number
  orderBy?: string | null
  sortBy?: string | null
  code?: string | null
  name?: string | null
}

export type IApiCustomerResponse = {
  data: IListCustomer[]
}

export type IApiMasterWarehouseAccountResponse = {
  code: string
  name: string
  warehouseTypeId: number
}

export type IListCustomer = {
  customerId: string
  code: string
  name: string
  address: string
}

export type IListMasterWarehouse = {
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
}

export type IApiMasterWarehouseResponse = {
  data: IListMasterWarehouse[]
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

export type IApiUOMResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<{
    productId: number
    masterProductId: null
    productName: null
    productType: null
    unitOfMeasureId: null
    unitOfMeasureName: string
    uOMLevel: number
    isPurchasedUOM: null
    conversionValue: number
  }>
}

export type IParamsSubmit = {
  salesOrderId: string
  masterWarehouseId: string
  purchaseOrderNumber: string
  customerId: string
  deliveryDate: string
  additionalInfo: string | null
  salesOrderProductList: Array<{
    productId: string
    qty: string
    price: string
  }>
  masterProductId?: string
}

export type IListSalesOrder = {
  salesOrderId: string
  salesOrderNumber: string
  customerCode: string
  customerName: string
  deliveryDate: string
  purchaseOrderNumber: string | null
  masterWarehouseName: string
  status: string
}

export type IParamsExport = {
  salesOrderNumber?: string
  customerCode?: string
  customerName?: string
  deliveryDateStart?: Date | null
  deliveryDateEnd?: Date | null
  purchaseOrderNumber?: string | null
  masterWarehouseName?: string
  status?: string
}

export interface IPropsQueryParamsSalesOrder {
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
  sites?: string
}

export type IApiResponseList = {
  data: Array<IListSalesOrder>
  numberOfPages: number
  pageIndex: number
  total: number
}

export type IListProductDetail = {
  salesOrderProductId: string
  salesOrderId: string
  masterProductId: number
  productId: number
  productCode: string
  productName: string
  uOM: string
  qty: number
  price: number
}

export type IApiResponseDetail = {
  data: {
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
    status: string
    salesOrderProductList: IListProductDetail[]
    persona: string
  }
}

export type ISalesTransferDetail = {
  product?: IListProduct | null
  masterProductId: string
  qtyUnit: string
  unitOfMeasure: IListUOM | null
  unitPrice: string
  totalPrice: number
}

export type FileProp = {
  name: string
  type: string
  size: number
}

export type ITypePriceProduct = {
  isRegister: boolean
  price: number
}

export type IApiProuctPrice = {
  data: ITypePriceProduct
}

export type TParamsGetListMasterWarehouseIds = {
  sites?: string
  search: string
}
