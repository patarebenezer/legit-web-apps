export interface IPropsListMenu {
  search: string
  pageSize: number
  pageIndex: number
}

export type IListMenu = {
  id: string
  status: boolean
  productName: string
  productShortName: string
  imageUrl: null | string
  menuCode: string
  category: string
  categoryDetail: string
  billOfMaterialId: string
  price: number
  tags: string
  preferences: string
  startDate: string
  endDate: string
  detail: string
  isMultiplePrice: boolean
  isInclusive: boolean
  priceBeforeTax: number
  priceAfterTax: number
}

export type IApiResponse = {
  data: Array<IListMenu>
  meta: {
    totalRowCount: number
  }
  totalData: number
  pageSize: number
  pageIndex: number
}

export interface DetailMenuBundle {
  menuId: string
  quantity: number
}

export interface IPropsAddMenu {
  id?: string
  name: string
  shortName: string
  menuCode: string
  isActive: boolean
  detail: string
  imgUrl: string
  productGroup: string
  menuCategoryDetail: string
  preferenceIds: number[] | []
  tagIds: string[] | []
  billOfMaterialId?: number
  variantCategoryIds: number[] | []
  hasVariant: boolean
  themeMenuOnPOS: string
  isInclusive: boolean
  taxValue: number
  priceBeforeTax: number
  priceAfterTax: number
  printZeroValue: boolean
  openPrice: boolean
  effectiveStartDate: string
  effectiveEndDate: string | null
  isBundle: boolean
  bundleMenus: DetailMenuBundle[] | []
  inventoryLevelType: string
  inventoryThreshold: number
}

export type IPropsGetListPreferences = {
  preferenceId: number | null
  category: string
  preferenceItem: string
  search: string
}

export type IListVariant = {
  variantCatId: string
  variantCatName: string
  variantId: number
  variantName: string
  variantPrice: number
  isActive: boolean
}

export type IListVariantCategory = {
  variantCategoryId: number
  variantCategoryName: string
  variantCategoryCode: string
  minQty: number
  maxQty: number
  notes: string
  listVariant: Array<IListVariantMenu>
}

export type IListVariantMenu = {
  variantCode: string
  variantId: number
  variantName: string
  price: number
}

export interface IPropListMenuCategory {
  search: string
  pageSize: number
  pageIndex: number
  isActive?: boolean
}

export interface IPropListMenuTag {
  search: string
  pageSize: number
  pageIndex: number
}

export interface IPropListVariantCategory {
  search: string
  pageSize: number
  pageIndex: number
  isActive?: boolean
}

export interface IPropDetailVariantCategory {
  variantCategoryId: number
}

export interface IDetailProduct {
  id: string
  externalId: string
  name: string
  shortName: string
  detail: string
  imgUrl: string
  price: number
  originalSellPrice: number
  originalPrice: number
  menuCategoryDetailId: string
  tax: string
  otherTax: boolean
  isInclusive: boolean
  taxValue: number
  taxAmount: number
  priceBeforeTax: number
  priceAfterTax: number
  printZeroValue: boolean
  openPrice: boolean
  themeMenuOnPOS: string
  productGroup: string
  templateName: string
  menuCode: string
  companyCode: null
  hasVariant: boolean
  isActive: boolean
  label: null
  cogs: number
  effectiveStartDate: string
  effectiveEndDate: null | string
  billOfMaterialId: number
  createdBy: string
  createdAt: string
  updatedBy: string
  updatedAt: string
  isDeleted: boolean
  deletedAt: null
  isBundle: boolean
  inventoryLevelType: string
  inventoryThreshold: number
}

export interface IDetailTags {
  id: string
  name: string
}

export interface IDetailPreferences {
  category: string
  id: number
  item: string
}

export interface IDetailCategory {
  menuCategoryId: string
  menuCategoryDetailId: string
  salesAccountNumber: string
  cogsAccountNumber: string
  discountAccountNumber: string
}

export interface IDetailMenuBundle {
  category: string
  categoryDetail: string
  detail: string
  id: string
  menuCode: string
  price: number
  productName: string
  productShortName: string
  quantity: number
  status: boolean
  priceBeforeTax: number
  priceAfterTax: number
}
export interface IResponseDetailMenu {
  product: IDetailProduct
  tags: IDetailTags[]
  variants: IListVariantCategory[]
  category: IDetailCategory
  preferences: IDetailPreferences[]
  bundleMenus: IDetailMenuBundle[]
}

export type IMenuPriceListApiResponse = {
  data: Array<IListMenuPrice>
  totalData: number
  pageSize: number
  pageIndex: number
}

export type IListMenuPrice = {
  menuTemplateId: string
  isActive: boolean
  menuTemplateName: string
  menuName: string
  menuPrice: number
  brandName: string
  salesModeName: string
  totalOutlet: number
  totalData: number
  pageSize: number
  pageIndex: number
  isInclusive: boolean
  menuPriceAfterTax: number
  menuPriceBeforeTax: number
}

export type IListMenuBundle = {
  id: string
  productName: string
  productShortName: string
  category: string
  categoryDetail: string
  menuCode: string
  price: number
  quantity: number
  priceBeforeTax: number
  priceAfterTax: number
}

export interface optionTax {
  id: number
  value: number
  label: string
}

export interface IUploadMenuImage {
  menuCode: string
  urlImage: string
  fileName?: string
  status?: 'pending' | 'failed' | 'success'
  note?: string
  loading?: boolean
}

export interface IUploadImageByMenuCode {
  listImage: IUploadMenuImage[]
}

export interface optionInventoryAlert {
  id: string
  value: string
}
