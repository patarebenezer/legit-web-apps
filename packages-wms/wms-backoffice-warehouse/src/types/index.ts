export interface IPropsListWarehouse {
  code?: string | null
  name?: string | null
  address?: string | null
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
  persona?: 'OUTLET' | 'WAREHOUSE' | null
  sitesCode: string
  managementCode: string
  brandCode: string
}

export interface IListWarehouse {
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
  isMaintainExpiredDate: boolean
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListWarehouse>
}

export type IPropsOptionWarehouse = {
  warehouseName: string
  warehouseLocation: string
  warehouseLocationName: string
  warehouseTypeId: number
}

export type IPropsAddWarehouse = {
  masterWarehouseCode: string
  masterWarehouseName: string
  masterWarehouseAddress: string
  managementCenterId: string
  sitesId: string
  warehousePersonaId: string
  brandId: string
  warehouseList: IPropsOptionWarehouse[]
  isMaintainExpiredDate: boolean
  accountId: number | null
  isCustomer: boolean
}

export type IPropsUpdateWarehouse = {
  masterWarehouseCode: string
  masterWarehouseName: string
  masterWarehouseAddress: string
  managementCenterId: string
  sitesId: string
  warehousePersonaId: string
  brandId: string
  warehouseList: IPropsOptionWarehouse[]
  isMaintainExpiredDate: boolean
  accountId: number | null
  isCustomer: boolean
}

export interface IPropsListStockLocation {
  search: string
}

export type IListStockLocation = {
  warehouseTypeId: number
  warehouseTypeName: string
  warehouseTypeLocation: string
}

export type IApiStockListResponse = {
  data: Array<IListStockLocation>
}

export type IApiDetailWarehouseResponse = {
  data: {
    masterWarehouseId: number
    masterWarehouseCode: string
    masterWarehouseName: string
    masterWarehouseAddress: string
    persona: string
    isMaintainExpiredDate: boolean
    accountId: number
    accountCode: string
    accountName: string
    isCustomer: boolean
    latitude: string
    longitude: string
    timezone: string
    brand: {
      brandId: string
      brandCode: string
      brandName: string
      sitesId: string
      sitesCode: string
      sitesName: string
    }
    sites: {
      sitesId: string
      sitesCode: string
      sitesName: string
      sitesMasterWarehouseList: null
    }
    managementCenter: {
      managementCenterId: string
      managementCode: string
      managementName: string
    }
    warehousePersona: {
      warehousePersonaId: string
      warehousePersonaCode: string
      warehousePersonaName: string
    }
    warehouseList: Array<{
      warehouseId: number
      warehouseName: string
      warehouseLocation: string
      warehouseLocationName: string
      warehouseTypeId: number
    }>
  }
}

export interface IFormWarehouseList {
  warehouseName: string
  warehouseLocation: string
  warehouseLocationName: string
  warehouseTypeId: number
}

export interface IAddWarehouseFormInput {
  masterWarehouseCode: string | null
  masterWarehouseName: string | null
  masterWarehouseAddress: string | null
  latitude: string | null
  longitude: string | null
  timezone: IListTimezone | null
  managementCenter: IListManagementCenter | null
  site: IListSite | null
  warehousePersona: IListWarehousePersona | null
  brand: IListBrand | null
  warehouseList: IFormWarehouseList[]
  coa: TListCoa | null
  isCustomer: boolean
  isMaintainExpiredDate: boolean
}

export interface IUpdateWarehouseFormInput {
  masterWarehouseCode: string | null
  masterWarehouseName: string | null
  masterWarehouseAddress: string | null
  latitude: string | null
  longitude: string | null
  timezone: IListTimezone | null
  managementCenter: IListManagementCenter | null
  site: IListSite | null
  warehousePersona: IListWarehousePersona | null
  brand: IListBrand | null
  warehouseList: IFormWarehouseList[]
  isMaintainExpiredDate: boolean
  coa: TListCoa | null
}

export interface IListTimezone {
  label: string
  value: string
}

export interface IDetailWarehouseFormInput {
  masterWarehouseCode: string | null
  masterWarehouseName: string | null
  masterWarehouseAddress: string | null
  warehouseList: IFormWarehouseList[]
}

export type IListManagementCenter = {
  managementCenterId: string
  managementCode: string
  managementName: string
}

export type IApiManagementCenterResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListManagementCenter[]
}

export type IListSite = {
  sitesId: string
  sitesCode: string
  sitesName: string
}

export type IApiSiteResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListSite[]
}

export type IListWarehousePersona = {
  warehousePersonaId: string
  warehousePersonaCode: string
  warehousePersonaName: string
}

export type IApiWarehousePersonaResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListWarehousePersona[]
}

export type IListBrand = {
  brandId: string
  brandCode: string
  brandName: string
  sitesId: string
  sitesCode: string
  sitesName: string
}

export type IApiBrandResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListBrand[]
}

export type FileProp = {
  name: string
  type: string
  size: number
}

export type TPropsListCoa = {
  search?: string
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
}

export type TListCoa = {
  companyCode: string
  code: string
  name: string
  id: number
}

export type TApiResponseCoa = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: TListCoa[]
}
