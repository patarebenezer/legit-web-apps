import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite
export interface IPropsQueryParamsSalesOrderOut {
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
  salesOrderOutStatus: string
  shippingTrackingNumber?: string
  sites?: string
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
  salesOrderOutStatus: string
}

export type IApiResponseList = {
  data: Array<IListSalesOrder>
  numberOfPages: number
  pageIndex: number
  total: number
}

export type TlistInventoriesBasket = {
  salesOrderOutInventoryId: string
  bucket: string
}

export type IProductListDetail = {
  salesOrderOutInventoryId: string
  productId: number
  productCode: string
  productName: string
  uOM: string
  qty: number
  expiredDate: string
  inventories: TlistInventoriesBasket[]
}

export type IApiResponseDetail = {
  data: {
    salesOrderId: string
    salesOrderPickListUserId: string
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
    salesOrderOutStatus: string
    totalPackage: number | null
    shippingTrackingNumber: string
    salesOrderProductList: IProductListDetail[]
  }
}

export type IApiResponseListShipped = {
  data: { data: Array<IProductListDetail> }
}

export type IParamsReturnProduct = {
  salesOrderOutInventoryId: string
  qtyReturn: number
  reason: string
}

export type IParamsSavePackaing = {
  totalPackage: number
}

export type IApiPrintResponse = {
  data: {
    salesOrderId: string
    salesOrderPickListUserId: string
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
    qrcode: string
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

export type TStateModal = {
  title: string
  labelMain: string
  onClickMain: () => void
  openModal: boolean
}
