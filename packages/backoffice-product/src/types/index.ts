export interface IPropsListProduct {
  name: string
  brandId: number
  brand: string
  outletId: number
  outlet: string
  categoryId: number
  category: string
  isActive: true
  search: string
  longitude: number
  latitude: number
  limit: number
  offset: number
}

export type IListProduct = {
  productId: string
  productName: string
  productDetail: string
  imageUrl: string
  price?: number | null
  productOutletPrices: string
  productGroup: string
  brandNames: string
  outletNames: string
  custom_image: string | null
  isBestSeller: boolean | null
  isShowFoomaApps: boolean
  isShowPwaApps: boolean
  templateName: string
  menuCategoriesOutlet: string
  categoriesGeneral: string
  hasVariant: boolean
  preferences: string
  isActive: boolean
  label: null
  totalFavourites: number
  isFavouritedByUser: boolean
}

export type IApiResponse = {
  data: Array<IListProduct>
  meta: {
    totalRowCount: number
  }
  totalData: number
}

export interface IPropsAddProduct {
  name: string
  price?: number | null
  isActive: boolean
  detail: string
  imgUrl: string
  productGroup: string
  brandIds: any
  custom_image: string | null
  isBestSeller: boolean | null
  isShowFoomaApps: boolean
  isShowPwaApps: boolean
  outletIds: any
  transactionTypeIds: any
  menuCategoryOutletIds: any
  categoryIds: any
  preferenceIds: any
  hasVariant: boolean
  templateName: string
  label: string
}

export type IPropsGetListBrand = {
  group: string
  status: string
  search: string
}

export type IPropsGetListOutlet = {
  outletName: string
  brandName: string
  brandGroup: string
  city: string
}

export type IPropsGetListCategory = {
  categoryId: number
  categoryGeneral: string
  status: string
  search: string
}

export type IPropsGetVariantList = {
  variantCatName?: string
  variantName?: string
  productId: string
  isActive?: boolean
  search: string
  limit: number
  pageIndex: number
}

export type IPropsGetListTransaction = {
  categoryId: number
  categoryGeneral: string
  status: string
  search: string
}

export type IPropsGetListPreferences = {
  preferenceId: number
  category: string
  preferenceItem: string
  search: string
}

export interface IPropsListDetailProduct {
  group: string
  status: string
  search: string
  limit: number
  page: number
}

export type IListDetailProduct = {
  brandId: number
  brandIdInternal?: string
  brandGroup: string
  brandName: string
  brandLogo?: string
  outlets?: []
  inactiveDatetime?: string | null
  isShowFoomaApps: boolean
  isShowPwaApps: boolean
  isActive?: boolean
  createdAt?: string | null
  updatedAt?: string | null
  custom_image: string | null
  isBestSeller: boolean | null
}

export type IListVariantProduct = {
  variantCatId: number
  variantCatName: string
  variantId: number
  variantName: string
  variantPrice: number
  isActive: boolean
}

export type IApiDetailResponse = {
  data: Array<IListVariant>
  meta: {
    totalRowCount: number
  }
  total: number
}

export type IPropsDetailProduct = {
  productId: string
}

export type IPropsUpdateProduct = {
  categoryIds: any
  preferenceIds: any
  cogs: number
  custom_image: string | null
  isBestSeller: boolean | null
  isShowFoomaApps: boolean
  isShowPwaApps: boolean
}

export type IPropsDeleteProduct = {
  productId: string
}

export type IData = {
  name: string
  price?: number | null
  isActive: boolean
  detail: string
  imgUrl: string
  productGroup: string
  brandIds: any
  outletIds: any
  transactionTypeIds: any
  menuCategoryOutletIds: any
  custom_image: string | null
  isBestSeller: boolean | null
  isShowFoomaApps: boolean
  isShowPwaApps: boolean
  categoryIds: any
  preferenceIds: any
  hasVariant: boolean
  templateName: string
  label: string
  cogs: number
}

export interface IPropsAddVariant {
  variantCatId: string
}

export type IPropsUpdateVariant = {
  variantName: string
  price?: number | null
  isActive: boolean
  variantCatId: string
  variantCatName?: string
  categoryVariant?: string
}

export type IListVariant = {
  variantCatId: string
  variantCatName: string
  variantId: number
  variantName: string
  variantPrice: number
  isActive: boolean
}

export interface IPropsAddCategory {
  variantCatName: string
  isActive: boolean
}

export type IDataVariant = {
  variantCatId: string
  variantCatName: string
  variantId: number
  variantName: string
  variantPrice: number
  isActive: boolean
}

export type IProsUpdateBrand = {
  brandId: number
  group: string
  brandName?: string
  brandLogo?: string
  isActive?: boolean
}

export type IDataBrand = {
  brandId: number
  externalId: string
  brandGroup: string
  brandName: string
  brandLogo: string
  inactiveDatetime?: any
  isActive: boolean
  createdAt: Date
  updatedAt?: any
  isDeleted: boolean
  deletedAt?: any
}

export interface IPropsExportFile {
  exportType?: string
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string | undefined
  sortBy?: string
  voucherID?: string
  type?: string
}
