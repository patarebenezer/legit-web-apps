import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite
export interface IPropsQueryParamsSalesOrderPicklist {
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

export type IListSalesOrderPicklist = {
  salesOrderId: string
  salesOrderNumber: string
  customerCode: string
  customerName: string
  deliveryDate: string
  purchaseOrderNumber: string | null
  masterWarehouseName: string
  status: string
  isStart: boolean
}

export type IApiResponseList = {
  data: Array<IListSalesOrderPicklist>
  numberOfPages: number
  pageIndex: number
  total: number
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
    salesOrderPickListUserId: string
    salesOrderProductList: Array<{
      salesOrderProductId: string
      salesOrderId: string
      productId: number
      productCode: string
      productName: string
      uOM: string
      qty: number
      price: number
    }>
  }
}

export type IProductList = {
  productId: number
  masterProductId: number | null
  productName: string
  productCode: string
  productInventoryId: string
  unitOfMeasure: string
  qtyRequest: number
  qtyPicked: number
  qtyPick: number
  qtyAvailable: number
  location: string
  expiredDate: string
  storage: string
}

export type IApiResponseProductList = {
  data: IProductList[]
}

export type IProductListInventory = {
  productInventoryId: string
  productId: number
  type: string
  productionDate: string
  expiredDate: string
  qtyUnit: string
  productionCode: string
  productionUniqueCode: string
  productName: string
  productCode: string
  masterProductName: string
  unitOfMeasure: string
  qty: number
  batch: number
  productConversionId: string
  location: string
  isRegistered: boolean
  isHasExpiredDate: boolean
  qtyAvailable: number
  qtyRequest: number
  qtyPicked: number
}

export type IApiInventoryWarehouseResponse = {
  data: IProductListInventory
}

export interface IPropsPickProduct {
  productInventoryId: string
  qty: number
}
