import type { ICoreMultiEcosystemTypes } from '@wms-backoffice/multi-ecosystem'

export type IListSite = ICoreMultiEcosystemTypes.IListSite

export interface IPropsListRackManagement {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
  capacity?: string
  location?: string
  rack?: string
  storage?: string
  warehouseName?: string
}

export type TListTable = {
  rack: number
  location: string
  storage: number
  warehouseName: string
  masterStorageId: string
  capacity: number
}

export interface IApiResponseLListTable {
  total: number
  pageIndex: number
  numberOfPages: number
  data: TListTable[]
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

export type IListStockLocation = {
  warehouseTypeId: number
  warehouseTypeName: string
  warehouseTypeLocation: string
}

export type TLevelList = {
  levelName: string
  capacity: number | null
  rackNumber: string
  rackId: string
}

export type TRackList = {
  rackName: string
  levelList: TLevelList[]
}

export type IForm = {
  warehouse: IListLocationWarehouse | null
  location: IListStockLocation | null
  rackList: TRackList[]
  levelListParent: TLevelList[]
}

export type TFormEditLevel = {
  editLevel: TLevelList
}

export type IApiLocationWarehouseResponse = {
  data: IListLocationWarehouse[]
}

export type TParamsSubmit = {
  masterWarehouseId: number
  warehouseTypeId: number
  storages: Array<{
    name: string
    racks: Array<{
      level: string
      capacity: number
    }>
  }>
}

export type TRacks = {
  rackId: string
  code: string
  level: string
  capacity: number
  qr: string
}

export type TRacksPrint = {
  rackId: string
  code: string
  level: string
  capacity: number
  qr: string
  storageName: string
}

export type TStorages = {
  storageId: string
  name: string
  racks: TRacks[]
}

export type IApiResponseDetail = {
  masterStorageId: string
  warehouseName: string
  location: string
  storages: TStorages[]
}

export type TParamsUpdate = {
  storages: Array<{
    storageId: string | null
    name: string
    racks: Array<{
      rackId: string | null
      level: string
      capacity: number
    }>
  }>
}

export type TParamsGetListWarehouse = {
  sites?: string
  search?: string
}
