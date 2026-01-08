import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListStockAdjustment {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
  date?: string
  inventoryAdjustmentNumber?: string
  status?: string
  warehouseName?: string
  type?: string
  sites?: string
}

export type IPropsDetail = {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
  expiredDate?: string
  itemCode?: string
  itemName?: string
  location?: string
  price?: string
  qtyAfter?: string
  qtyBefore?: string
  qtyVariance?: string
  unitOfMeasureName?: string
  valueCounted?: string
  valueStock?: string
  valueVariance?: string
  bucketCode?: string
  storage?: string
}

export interface IPropsGetListStockLocation {
  search: string
  masterWarehouseId?: number | null
}

export type IListStockLocation = {
  warehouseTypeId: number
  warehouseTypeName: string
  warehouseTypeLocation: string
}

export type IApiResponseStockLoc = {
  data: {
    data: IListStockLocation[]
  }
}

export type IApiMasterWarehouseAccountResponse = {
  code: string
  name: string
  warehouseTypeId: number
}

export type IApiResponseList = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<ITypeListInventoryAdjustment>
}

export type ITypeListInventoryAdjustment = {
  inventoryAdjustmentId: string
  inventoryAdjustmentNumber: string
  date: string
  warehouseName: string
  status: string
  statusDate: string
  submitDate: string
  type: string
}

export type IApiGenerateResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IProductInventoryList>
}

export type IApiGenerateResponseV2 = {
  data: Array<IProductInventoryGenerateV2>
}

export type IProductInventoryGenerateV2 = {
  productInventoryId: string
  productId: number
  productCode: string
  productName: string
  location: string
  bucketCode: string
  expiredDate: string
  qty: number
  unitOfMeasureId?: string
  unitOfMeasureName: string
  productionCode: string
  productionUniqueCode: string
  productionQRCodeValue: string
  warehouseTypeLocation: string
  isWithdraw?: boolean
  warehouseTypeId: number
}

export type IProductInventoryList = {
  inventoryAdjustmentProductInventoryId: string
  productCode: string
  productName: string
  locationName: string
  bucketCode: string
  expiredDate: string
  qty: number
  unitOfMeasure: string
}

export type IFormTypes = {
  qty: number | null
  item: IListProduct | null
  uom: IListUOM | null
  expiredDate: string
  location: IListStockLocation | null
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
  isHasExpiredDate: boolean
}

export type IApiProductResponse = {
  data: IListProduct[]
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

export type IListInventoryParams = {
  productInventoryId: string
  expiredDate: string
  qtyAfter: number
  productId: number
  productionCode: string
  productionUniqueCode: string
  productionQRCodeValue: string
  warehouseTypeId: number
}

export type IParamsPostSubmit = {
  type: string
  sites?: string
  masterWarehouseId: number
}

export type IParamsPutSubmit = {
  inventoryList: Array<{
    inventoryAdjustmentProductInventoryId: string
    productInventoryId: string
    productId: number
    expiredDate: string
    qtyAfter: number
    productionCode: string
    productionUniqueCode: string
    productionQRCodeValue: string
    warehouseTypeId: number
  }>
}

export type IPopsParamsListGenerate = {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
  expiredDate?: string | null
  itemCode?: string | null
  itemName?: string | null
  location?: string | null
  price?: number | null
  qtyAfter?: number | null
  qtyBefore?: number | null
  qtyVariance?: number | null
  unitOfMeasureName?: string | null
  valueCounted?: number | null
  valueStock?: number | null
  valueVariance?: number | null
}

export type IPopsParamsListGenerateV2 = {
  expiredDate?: string | null
  itemCode?: string | null
  itemName?: string | null
  location?: string | null
  qty?: number | null
  unitOfMeasureName?: string | null
}

export type IParamsPostAddProductInventory = {
  productId: number
  warehouseTypeId: number
  expiredDate: string | null
  qty: number
  productInventoryId: string | null
}

export type IParamsPutUpdateQty = {
  qty: number
  inventoryAdjustmentProductInventoryId: string
}

export type IFormInput = {
  productListInventories: ITypeInventoriesDetail[]
  submitDate: ITypeDate | null
  warehouseById: TListMasterWarehouse | null
}

export type IResAddProductInventories = {
  productInventoryId: string
  productId: number
  productCode: string
  productName: string
  location: string
  bucketCode: string
  expiredDate: string
  qty: number
  unitOfMeasureId: string
  unitOfMeasureName: string
  productionCode: string
  productionUniqueCode: string
  productionQRCodeValue: string
  warehouseTypeLocation: string
}

export type IApiResMutationAddProduct = {
  data: IResAddProductInventories
}

export type IApiResponseDetail = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<ITypeInventoriesDetail>
  inventoryAdjustmentId: string
  inventoryAdjustmentNumber: string
  warehouse: TListMasterWarehouse
  warehouseTypeLocation: string
  date: string
  remarks: string
  status: string
  empty: number
  persona: string
  isHasExpiredDate: boolean
}

export type ITypeInventoriesDetail = {
  inventoryAdjustmentProductInventoryId: string
  productInventoryId: string
  productId: number
  productCode: string
  productName: string
  locationName: string
  warehouseTypeLocation: string
  bucketCode: string
  expiredDate: string
  qty: number
  unitOfMeasureName: string
  isWithdraw: boolean
  storage: string
}

export type IFormEdit = {
  warehouse: string
  date: string
  remarks: string
  status: string
  inventoryAdjustmentNumber: string
  productListInventories: ITypeInventoriesDetail[]
}

export type IApiChechHasDraft = {
  inventoryAdjustmentId: string
}

export type IPropsGenerate = {
  sites?: string
  type: string
  masterWarehouseId?: number
  date: string
}

export type ITypeDate = {
  label: string
  value: string
}

export type FileProp = {
  name: string
  type: string
  size: number
}

export type IPropsImportStockAdjustment = {
  files: any
  sites?: string
  masterWarehouseId: number
  inventoryAdjustmentId: string
}

export type TListMasterWarehouse = {
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
  persona: string
  isMaintainExpiredDate: boolean
  isInventoryAdjustmentGenerated: boolean
}

export type TApiMasterWarehouseResponse = {
  data: TListMasterWarehouse[]
}

export type TParamsListWarehouseById = {
  sites: string
  search: string
  inventoryAdjustmentType: string
}
