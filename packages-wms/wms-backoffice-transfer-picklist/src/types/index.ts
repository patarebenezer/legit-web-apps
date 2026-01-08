import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListTransferPicklist {
  transferRequestId?: string | null
  transferRequestCode?: string | null
  deliveryDateStart?: Date | null
  deliveryDateEnd?: Date | null
  originMasterWarehouseName?: string | null
  destinationMasterWarehouseName?: string | null
  notes?: string | null
  transferRequestStatus?: string | null
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
  sites?: string
}

export interface IParamsProductList {
  transferRequestId: string
  pickListId?: string | null
}

export type IListTransferPicklist = {
  transferRequestId: string
  transferRequestCode: string
  deliveryDate: string
  originMasterWarehouseName: string
  destinationMasterWarehouseName: string
  notes: string | null
  transferRequestStatus: string
  openStatus: string
  isStart: boolean
}

export type IParamsPickup = {
  inventoryList: [
    {
      productId: number
      productInventories: [
        {
          productInventoryId: string
          qty: number
        }
      ]
    }
  ]
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListTransferPicklist>
}

export type IPropsWithdrawNotes = {
  notes: string
}

export type IDataDetail = {
  transferRequestId: string
  transferRequestCode: string
  deliveryDate: string
  originMasterWarehouse: {
    masterWarehouseId: number
    masterWarehouseCode: string
    masterWarehouseName: string
  }
  destinationMasterWarehouse: {
    masterWarehouseId: number
    masterWarehouseCode: string
    masterWarehouseName: string
  }
  notes: string
  transferRequestStatus: string
  notesDate: string | null
  notesBy: string | null
  pickListDate: string
  transferPickListId: string
  productList: IProductList[]
  openStatus: string
  originWarehouseId: number
}

export type IApiDetailTransferPicklistResponse = {
  data: {
    data: IDataDetail
  }
}

export type IProductList = {
  productId: number
  masterProductId: number
  productName: string
  productCode: string
  productInventoryId: string | null
  unitOfMeasure: string
  qtyRequest: number
  qtyPicked: number
  qtyPick: number
  qtyAvailable: number
  location: string
  expiredDate: string
  transferRequestProductId: string
  isWithdraw: boolean
  storage: string
  /** @default false */
  isSelected?: boolean
}

export type IApiProductListResponse = {
  data: {
    data: {
      productList: IProductList[]
      qtyUnavailable: number
    }
  }
}

export type IProductListSearchOrQrcode = {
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
}

export type IApiResponseProductSearchOrQrcode = {
  data: {
    data: IProductListSearchOrQrcode
  }
}

export type IPropsWithdraw = {
  notes: string
  productList: Array<{
    transferRequestProductId: string
  }>
}

export type IPropsAutorize = {
  transferRequestId: string
}

export type ITypeEndPickList = {
  transferPicklistId: string
  transferRequestId: string
}

export type IGuidanceProductList = {
  productName: string
  productCode: string
  productExpired: string
  qty: number
  unitOfMeasure: string
  location: string
}

export type IApiResponseGuidance = {
  data: {
    data: IGuidanceProductList[]
  }
}

export type ITypeQtyRecommendation = {
  qtyAvailable: number
  qtyRequest: number
  qtyPicked: number
}

export type IApiResponseRecommendationQty = {
  data: ITypeQtyRecommendation
}

export type TParamsGetProductByBasketCode = {
  basketCode: string
  warehouseId: number
}
