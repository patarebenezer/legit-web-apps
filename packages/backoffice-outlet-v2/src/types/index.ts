export interface IPropsListOutlet {
  pageSize: number
  pageIndex: number
  search: string
}

export type IListOutlet = {
  outletId: number
  isActive: boolean
  outletCode: string
  outletInitial: string
  brandGroup?: string | null
  brandName?: string | null
  address?: string | null
  outletName?: string | null
  longitude?: number | null
  latitude?: number | null
  province?: string | null
  city?: string | null
  postalCode?: string | null
  phone?: string | null
  whatsappNumber?: string | null
  outletImage?: string | null
  outletGroup: string | null
  type: string
  district: string
  subDistrict: string
  accountName?: string | null
  accountNumber?: number | null
  bank?: string | null
  emailSettlement?: string | null
}

export type IApiResponse = {
  data: Array<IListOutlet>
  meta: {
    totalRowCount: number
  }
  totalData: number
}
export interface IPropsAddOutlet {
  outletCode: string
  outletInitial: string
  outletName: string
  type: string
  group: string[]
  brands: any
  province: number | null | undefined
  city: number | null | undefined
  district: number | null | undefined
  subDistrict: number | null | undefined
  postalCode: string
  address: string
  longitude: number
  latitude: number
  timezone: TIME_ZONE
  phone: string
  whatsAppNumber: string
  email: string
  link: string
  description: string
  outletImage: any
  billHeader: any
  billFooter: any
  isActive: boolean
  outletLocations: IPropsLocation[]
  useGriplink: boolean
  // accountName: string
  // accountNumber: number
  // bank: string
  // emailSettlement: string
}

export type IPropsGetListBrand = {
  group: string
  status: string
  search: string
}

export type IPropsUpdateOutlet = {
  outletId: number
  outletCode: string
  outletInitial: string
  outletName: string
  type: string
  group: string[]
  brands: any
  province: number | null | undefined
  city: number | null | undefined
  district: number | null | undefined
  subDistrict: number | null | undefined
  postalCode: string
  address: string
  longitude: number
  latitude: number
  timezone: TIME_ZONE
  phone: string
  whatsAppNumber: string
  email: string
  link: string
  description: string
  outletImage: any
  billHeader: any
  billFooter: any
  isActive: boolean
  outletLocations: IPropsLocation[]
  salesMode?: IPropsSalesMode[]
  accountName: string
  accountNumber: number
  bank: string
  emailSettlement: string
  useGriplink?: boolean
}

export type IData = {
  outletId: number
  outletCode: string
  address: string
  outletName: string
  longitude: number | null
  latitude: number | null
  outletGroup: string
  province: string
  city: string
  postalCode: string
  phone: string
  email: string
  whatsappNumber: string
  outletImage: string
  isActive: false
  brands: any
  accountName: string
  accountNumber: number
  bank: string
  emailSettlement: string
}

export type IPropsUpdateBussinessHours = {
  outletId: number
  schedules: Array<IPropsListBusinessHours>
}

export type IPropsListBusinessHours = {
  businessHourId: string
  isOpen: boolean
  startDate: string | null
  dayFrom: number
  startTime: string
  endDate: string | null
  dayTo: number
  endTime: string
  type: string
}

export type IListProduct = {
  productOutletId: number
  outletId: number
  productId: string
  productName: string
  hasPromo: boolean
  hasStock: boolean
  isFavourite: boolean
  price: number
}

export interface IPropsListProductByOutlet {
  pageSize: number
  pageIndex: number
  outletId: number
}

export type IListProductByOutlet = {
  menuId: string
  menuCode: string
  menuCategory: string
  menuCategoryDetail: string
  menuName: string
  menuShortName: string
  isOutOfStock: boolean
  stockLevel?: number
  adjustBy?: number
  inventoryLevelType?: INVENTORY_LEVEL_TYPE
}

export interface IPropsListVariantByOutlet {
  pageSize: number
  pageIndex: number
  outletId: number
}

export type IListVariantByOutlet = {
  variantId: number
  variantCode: string
  variantCategoryName: string
  variantName: string
  relatedMenuCount: number
  isOutOfStock: boolean
  variantCategoryId: number
  stockLevel?: number
  adjustBy?: number
  inventoryLevelType?: INVENTORY_LEVEL_TYPE
}

export interface IPropsListProductByVariant {
  pageSize: number
  pageIndex: number
  variantId: number
  outletId: number
  variantCategoryId: number
}

export type IListProductByVariant = {
  menuId: string
  menuCode: string
  menuCategory: string
  menuCategoryDetail: string
  menuName: string
  menuShortName: string
  isOutOfStock: boolean
}

export type IApiResponseProduct = {
  data: Array<IListProduct>
  meta: {
    totalRowCount: number
  }
  totalData: number
}

export type IPropsDeleteOutlet = {
  outletId: number
}

export type IFormInput = {
  outletCode: string
  outletInitial: string
  outletName: string
  type: string
  group: string[]
  brands: any
  province: number | null | undefined
  city: number | null | undefined
  district: number | null | undefined
  subDistrict: number | null | undefined
  postalCode: string
  address: string
  longitude: number
  latitude: number
  timezone: TIME_ZONE
  phone: string
  whatsAppNumber: string
  email: string
  link: string
  description: string
  outletImage: any
  billHeader: any
  billFooter: any
  isActive: boolean
  outletLocations: IPropsLocation[]
  salesMode?: IPropsSalesMode[]
  accountName: string
  accountNumber: number
  bank: string
  emailSettlement: string
  useGriplink: boolean
}

export type IPropsLocation = {
  outletLocationType: string
  locationName: string
  allowMinusStock: boolean
}

export type IPropsSalesMode = {
  salesModeId: string
  salesModeName: string
  taxValue: number
  otherTaxValue: number
  otherTaxIncludeInTax: boolean
  brandId: number
  brandName: string
}

export interface IPropsInquireListBusinessHour {
  pageSize: number
  pageIndex: number
  outletId: number
}

export interface IPropsBusinessHour {
  id: string
  isOpen: boolean
  startTime: string
  endTime: string
  dayNameFrom: string
  dayIdFrom: number
  dayNameTo: string
  dayIdTo: number
  startDate?: string
  endDate?: string
  type: string
}

export interface IPropsListDays {
  id: number
  name: string
}

export enum INVENTORY_LEVEL_TYPE {
  AUTOMATIC_UPDATE_MENU_STATUS_AND_ALERT = 'AUTOMATIC_UPDATE_MENU_STATUS_AND_ALERT',
  AUTOMATIC_ALERT = 'AUTOMATIC_ALERT',
  NO_INVENTORY_LEVEL = 'NO_INVENTORY_LEVEL'
}

export type IPropsEnumInventoryLevel = {
  data: { id: INVENTORY_LEVEL_TYPE; value: string }[]
}

export type IPropsUpdateStockMenuVariant = {
  outletId: number
  mapStockMenuItem: any
  mapStockVariant: any
  mapAvailabilityMenuItem: any
  mapAvailabilityVariant: any
}

export enum TIME_ZONE {
  WIB = 'WIB',
  WITA = 'WITA',
  WIT = 'WIT'
}

export type IPropsEnumTimezone = {
  data: { id: TIME_ZONE; value: string }[]
}
