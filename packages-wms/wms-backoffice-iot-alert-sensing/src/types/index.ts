import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export type IListInventories = { data: IListDetail }

export type IPropsParamsBrand = {
  brandCode: string
  brandName: string
}

export type IListBrand = {
  brandId: string
  brandCode: string
  brandName: string
}

export type IApiBrandResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListBrand[]
}

export type IPropParamsItemList = {
  code: string
  name: string
}

export type IListDetail = {
  data: IArrayDetail[]
}

export type IArrayDetail = {
  location: string
  inventories: IListInventoriesDetail[]
}

export type IListInventoriesDetail = {
  productName: string
  productCode: string
  qty: number
  basketCode: string
  expiredDate: string
}

export interface IPropsGetListStockLocation {
  search: string
}

export type IListMasterWarehouse = {
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
}

export type IListStockLocation = {
  warehouseTypeId: number
  warehouseTypeName: string
  warehouseTypeLocation: string
}

export type IApiMasterWarehouseResponse = {
  data: IListMasterWarehouse[]
}

export type IPropsParamsInventories = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  locationId: number | null
  masterWarehouseId: number | null
  masterProductId: number | null
  brandCode: string | null
  brandName: string | null
}

export type IPropsExportFile = {
  locationId: number | null
  masterWarehouseId: number | null
  masterProductId: number | null
  brandCode: string | null
  brandName: string | null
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

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListDataTable[]
}

export type IListDataTable = {
  productCode: string
  stockLocation: string
  unitOfMeasure: string
  qty: number
  expiredDate: string
  basketCode: string
  masterWarehouseName: string
  productName: string
}

export type IFormValues = {
  warehouse: IListLocationWarehouse | null
  item: IListProduct | null
  location: IListStockLocation | null
  brand: IListBrand | null
}

export type IListLocationWarehouse = {
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
  masterWarehouseAddress: string
  persona: string
  brandName: string
  brandCode: string
  managementName: string
  managementCode: string
  sitesName: string
  sitesCode: string
}

export type IApiLocationWarehouseResponse = {
  data: IListLocationWarehouse[]
}

export interface IApiGetListOutletIotResponse {
  data: Array<{
    code: string
    name: string
    devices: Device[]
  }>
}

interface Device {
  id: string
  name: string
  topics: Topics
}

interface Topics {
  co2: string
  temperature: string
  humidity: string
}

export interface IApiGetAnomalyIotAlertSensing {
  overtime: boolean
  type: 'DANGER' | 'WARNING'
}

export interface IApiGetThresholdIotAlertSensing {
  chiller: Chiller
  freezer: Chiller
}

interface Chiller {
  temperature: Temperature
}

interface Temperature {
  danger: Danger
  warning: Danger
  success: Danger
}

interface Danger {
  top: number
  bot: number
}

export type TAutocompleteDropdownItem = {
  id: string
  title: string | null
}
