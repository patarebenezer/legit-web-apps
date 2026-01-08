export interface IPropsListWidget {
  widgetType: string
  position: string | null
  status: string
  search: string
  validFrom: string
  validTo: string
  limit: number
  page: number
}

export type IListWidget = {
  widgetId: number
  widgetDescription: string
  widgetType: string
  position: string | null
  defaultView: boolean
  linkUrl: string
  listImages: any
  view: string
  validFrom: string | null
  validTo: string | null
  isActive: boolean
  createdAt: string | null
  updatedAt: string | null
  isDeleted: false
  deletedAt: number | null
}

export type IApiResponse = {
  data: Array<IListWidget>
  meta: {
    totalRowCount: number
  }
  totalData: number
}

export interface IPropsAddWidget {
  widgetType: string | null
  widgetTitle: string | null
  widgetDescription: string | null
  view: string | null
  ctaButton: string | null
  linkUrl: string | null
  duration: number | null
  validFrom: string | null
  show: any
  validTo: string | null
  isActive: boolean | null
  excludeCustomerGroup: any
  backgroundImage: string | null
  mealTime: string | null
  listImages: any
  customerGroup: any
  isSortPreference: boolean | null
  dineInMode: boolean | null
  splashImage: string | null
  popupImage: string | null
  limitShowPopup: number | null
  smallBannerImage: string | null
}

export type IData = {
  widgetId: number | null
  widgetDescription: string
  widgetTitle: string | null
  widgetType: string
  position: string | null
  defaultView: boolean
  linkUrl: string
  validFrom: Date | ''
  validTo: Date | ''
  isActive: boolean
  createdAt?: string
  updatedAt?: string
  isDeleted?: boolean
  deletedAt?: any
}

export type IProsUpdateWidget = {
  widgetId: number | null
  widgetType: string | null
  widgetTitle: string | null
  widgetDescription: string | null
  view: string | null
  ctaButton: string | null
  duration: number | null
  linkUrl: string | null
  listImages: any
  validFrom: string | null
  show: any
  validTo: string | null
  isActive: boolean | null
  excludeCustomerGroup: any
  backgroundImage: string | null
  mealTime: string | null
  customerGroup: any
  isSortPreference: boolean | null
  dineInMode: boolean | null
  splashImage: string | null
  popupImage: string | null
  limitShowPopup: number | null
  smallBannerImage: string | null
}

export type IListWidgetDetail = {
  widgetDetailId: number
  widgetId: number
  itemId: number
  name: string
  url: string
  urlImage: string
  urlVideo: string
  description?: string | null
  lineUpName?: any
  readMoreDesc?: string | null
  readMoreTitle?: string | null
  linkUrl: string
  time?: any
  validFrom: string
  validTo: string
  createdAt: string
  updatedAt: string
  isDeleted: boolean
  deletedAt?: any
}

export type IApiDetailResponse = {
  data: Array<IListWidgetDetail>
  meta: {
    totalRowCount: number
  }
  totalData: number
}

export type IPropsAddWidgetPreferences = {
  widgetId: number | null
  preferenceItems: any
  categoryGenerals: any
  categoryGroups: any | null
  categoryOutlets: any | null
  maximalItem: number | null
}

export type IPropsUpdateWidgetPreferences = {
  widgetId: number | null
  preferenceItems: any | null
  categoryGenerals: any | null
  categoryGroups: any | null
  categoryOutlets: any | null
  maximalItem: any | null
  widgetPreferenceId: any | null
}

export interface IPropsAddDetailWidget {
  itemId: any
  widgetId: number | null
  name: any
  url?: string | null
  urlImage?: string | null
  urlVideo?: string | null
  linkUrl?: string | null
  description?: string | null
  readMoreDesc?: string | null
  readMoreTitle?: string | null
  customerGroup?: string | null
  ctaButton?: string | null
  lineUpName?: any
  position?: string | null
  validFrom: string
  validTo: string
  brandsId: any | null
  contentId: any
  brandsName: any | null
}

export type IDataDetail = {
  widgetDetailId: null
  widgetId: null
  itemId: string
  name: string
  url: string
  urlImage: string
  linkUrl: string
  description?: string | null
  urlVideo?: string | null
  customerGroup: any
  readMoreDesc?: string | null
  readMoreTitle?: string | null
  ctaButton?: string | null
  contentId: any
  position: any
  validFrom: string
  validTo: string
  lineUpName?: any
  createdAt: string
  updatedAt: string
  isDeleted: boolean
  deletedAt: any
  brandsId: any | null
  brandsName: any | null
}

export type IDataDetailPreferences = {
  widgetPreferenceId?: number | null
  maximalItem?: number | null
  widget?: any
  preferenceItems?: any
  categoryGenerals?: any
  createdAt: string
  updatedAt: string
  isDeleted: boolean
  deletedAt: any
  categoryGroups: any
  categoryOutlets: any
}

export type IProsUpdateWidgetDetail = {
  itemId: any
  widgetId: number | null
  name: any
  url?: string | null
  urlImage?: string | null
  urlVideo?: string | null
  description?: string | null
  linkUrl?: string | null
  lineUpName?: any
  readMoreDesc?: string | null
  readMoreTitle?: string | null
  customerGroup?: string | null
  ctaButton?: string | null
  position?: string | null
  validFrom: string
  validTo: string
  widgetDetailId: number | null
  brandsId: any | null
  brandsName: any | null
  contentId: any
}

export interface IPropsListProduct {
  name: string
  brandId: number | null
  brand: string
  outletId: number | null
  outlet: string
  categoryId: number | null
  category: string
  isActive: boolean | null
  search: string
  longitude: number | null
  latitude: number | null
}

export type IPropsGetListCategory = {
  categoryId: number | null
  categoryGeneral: string
  status: string
  search: string
}

export type IPropsGetListBrand = {
  group: string
  status: string
  search: string
}

export interface IPropsListPreferences {
  preferenceId: number | null
  category: string
  preferenceItem: string
  search: string
}

export interface IPropsListCustomerGroup {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export interface IPropsDeleteWidget {
  widgetId: number
}
export interface IPropsDeleteWidgetItem {
  widgetDetailId: number
}

export interface IPropsExportFile {
  type?: string
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string | undefined
  sortBy?: string
}

export interface IPropsBundleWidget {
  name: string | null
  urlImage?: string | null
  urlVideo?: string | null
  linkUrl?: string | null
  description?: string | null
  readMoreDesc?: string | null
  readMoreTitle?: string | null
  customerGroup?: string | null
  ctaButton?: string | null
  validFrom: string
  validTo: string
}

export interface IPropsDeleteWidgetBundle {
  widgetId: number
  widgetDetailId: number
  id: string
}
