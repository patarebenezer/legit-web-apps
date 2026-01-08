export interface IPropsListPurchaseRequest {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
  additionalInfo?: string
  masterWarehouseName?: string
  purchaseRequestStatus?: string
  originMasterWarehouseName?: string
  purchaseRequestCode?: string
  purchaseRequestDateStart?: Date | null
  purchaseRequestDateEnd?: Date | null
  requiredDateStart?: Date | null
  requiredDateEnd?: Date | null
}

export interface IPropsSearchMasterWarehouse {
  search?: string
}

export interface IPropsSearchProductList {
  code?: string
  name?: string
}

export type IListPurchaseRequest = {
  purchaseRequestId: string
  purchaseRequestCode: string
  purchaseRequestDate: string
  requiredDate: string
  masterWarehouseName: string
  additionalInfo: string
  purchaseRequestStatus: string
}

export type IApiResponse = {
  data: Array<IListPurchaseRequest>
  meta: {
    totalRowCount: number
  }
  total: number
}

export type IApiResponseGenerateCode = {
  data: {
    purchaseRequestCode: string
  }
}

export type IApiResponseBranch = {
  data: {
    data: Array<IMasterWarehouse>
  }
}

export type IListDropdownProduct = {
  masterProductId: number
  productName: string
  productCode: string
  baseUOM: string
}

export type IApiResponseProduct = {
  data: {
    data: Array<IListDropdownProduct>
  }
}

export type IProductList = {
  productId: number
  productCode: string
  productName: string
  qty: string | number
  unitOfMeasure: string
  baseUnitOfMeasure: string
  qtyBaseUnitOfMeasure: number | null
  masterProductId: number
  conversionValue: number
}

export interface IPropsRegisterPurchaseRequest {
  purchaseRequestId: string | null
  purchaseRequestDate: string
  requiredDate: string
  masterWarehouseId: number
  additionalInfo: string
  purchaseRequestCode: string
  productList: IProductList[]
}

export type IData = {
  unitOfMeasureId: string
  unitOfMeasureName: string
  unitOfMeasureValue: string
  isBaseUOM: boolean
}

export type IPropsUpdatePurchaseRequest = {
  purchaseRequestId: string
  purchaseRequestDate: string
  requiredDate: string
  masterWarehouseId: number
  additionalInfo: string
  purchaseRequestCode: string
  productList: IProductList[]
}

export type IMasterWarehouse = {
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
}

export type IAPIResponseDetail = {
  data: {
    data: {
      purchaseRequestId: string
      purchaseRequestCode: string
      purchaseRequestDate: string
      requiredDate: string
      additionalInfo: string
      purchaseRequestStatus: string
      notes: string | null
      notesDate: string | null
      notesBy: string | null
      masterWarehouse: {
        masterWarehouseId: number
        masterWarehouseCode: string
        masterWarehouseName: string
      }
      productList: IProductList[]
    }
  }
}

export interface IPropsGetListFilterStatuses {
  code: string
}

export type IListFilterStatus = {
  generalVariableId: string
  code: string
  value: string
  description: string
}

export type IApiFilterStatuses = {
  data: IListFilterStatus[]
}
