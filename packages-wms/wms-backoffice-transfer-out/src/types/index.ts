import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListTransferOut {
  transferRequestCode?: string | null
  transferOutCode?: string | null
  deliveryDateEnd?: Date | null
  deliveryDateStart?: Date | null
  originMasterWarehouseName?: string | null
  destinationMasterWarehouseName?: string | null
  transferRequestStatus?: string | null
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
  notes?: string | null
  sites?: string
}

export type IListTransferOut = {
  transferRequestId: string
  transferOutId: string
  transferRequestCode: string
  transferOutCode: string
  deliveryDate: string
  originMasterWarehouseName: string
  destinationMasterWarehouseName: string
  notes: string | null
  transferRequestStatus: string
  transferOutStatus: string
  openStatus: string
  persona: string
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListTransferOut>
}

export type IProductList = {
  masterProductId: number
  productId: number
  productName: string
  productCode: string
  qtyRequest: number
  qtyPicked: number
  qtyPacking: number
  expiredDate: string
  transferPickListInventoryId: string
  unitOfMeasure: string
  productInventoryId: string | null
  qty?: number | null
  isReplaced?: boolean | false
  qtyReturn: number
  transferOutInventoryId: string
  product?: any | null
  inventories: TListInventories[]
}

export type TListInventories = {
  transferOutInventoryId: string
  productInventoryId: string
  bucketCode: string
  qty: number
}

export type IApiProductListResponse = {
  data: {
    data: IProductList[]
  }
}

export type IApiProductListResponseOutlet = {
  data: {
    data: IProductListOutlet[]
  }
}

export type IProductListOutlet = {
  masterProductId: number
  productName: string
  productCode: string
  unitOfMeasure: string
  qtyRequest: number
  qtyPicked: number
  qtyOutstanding: number
  isHasExpiredDate: boolean
  qtyRequestUnitOfMeasure: number
  requestUnitOfMeasure: string
}

export type IApiProductRecommendation = {
  data: {
    productList: IProductListOutletRecom[]
    qtyUnavailable: number
    qtyPicked: number
  }
}

export type IProductListOutletRecom = {
  productId: number
  masterProductId: number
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
  qtyOnHand: number
  conversionValue: number
}

export type IInventoryList = {
  productInventoryId: string
  qty: number
  isReplaced: boolean
  qtyReplaced: number
  productId: number
}

export type IParamsSavePackaing = {
  qtyPackage: number
}

export type IParamsReturnProduct = {
  qtyReturn: number
  reason: string
  transferOutInventoryId: string
}

export type TDataInformation = {
  transferRequestCode: string
  deliveryDate: string
  transferOutStatus: string
  originMasterWarehouse: string
  destinationMasterWarehouse: string
  transferOutCode: string
  actualDate: string
  transferRequestStatus: string
}

export type IDataDetail = {
  transferRequestId: string
  transferRequestCode: string
  deliveryDate: string
  transferOutStatus: string
  deliveryOrderId: string | null
  qtyPackage: number | null
  persona: string
  originMasterWarehouse: {
    masterWarehouseId: number
    masterWarehouseCode: string
    masterWarehouseName: string
    isMaintainExpiredDate: boolean
  }
  destinationMasterWarehouse: {
    masterWarehouseId: number
    masterWarehouseCode: string
    masterWarehouseName: string
    isMaintainExpiredDate: boolean
  }
  notes: string
  transferRequestStatus: string
  notesDate: string | null
  notesBy: string | null
  pickListDate: string
  transferPickListId: string
  actualDate: string
  transferOutId: string
  transferOutCode: string
  productList: IProductList[]
  canSaveOrShip: boolean
}

export type IFormEdit = {
  qtyReturn: number | null
  reason: IListReason | null
  qtyPackage: number | null
  transferRequestId: string
  transferRequestCode: string
  deliveryDate: string
  transferOutStatus: string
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
  actualDate: string
  transferOutCode: string
  basketDropdown: TListInventories | null
  productList: IProductList[]
}

export type IApiDetailTransferPicklistResponse = {
  data: {
    data: IDataDetail
  }
}

export type IApiPrintDOResponse = {
  data: {
    qrCode: string
  }
}

export type IParamsPickup = {
  masterProductId: number
  productInventories: Array<{
    productInventoryId: string
    qty: number
  }>
}

export type IListReason = {
  masterReasonId: string
  code: string
  name: string
}

export type IApiReasonResponse = {
  reasons: IListReason[]
}

export type IApiCheckTransferPicklistResponse = {
  data: {
    data: {
      userPicklistActive: Array<string>
    }
  }
}

export type IPropsGetListRecommendedProduct = {
  transferRequestId: string
  masterProductId: string
  sites?: string
}

export type IPropsShipTransferOut = {
  id: string
  sites?: string
}

export type TListDataAddRecomm = {
  productId: number
  masterProductId: number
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
  qtyOnHand: number
  conversionValue: number
}

export type TListUomFromAdd = {
  productId: number
  unitOfMeasureName: string
  unitOfMeasureValue: string
  conversionValue: number
}

export type TApiListAddRecom = {
  productId: number
  unitOfMeasureName: string
  unitOfMeasureValue: string
  conversionValue: number
  productInventoryList: TListDataAddRecomm[]
}

export type TApiProductRecommendationAdd = {
  data: TApiListAddRecom[]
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

export type TStateModal = {
  title: string
  labelMain: string
  onClickMain: () => void
  openModal: boolean
}
