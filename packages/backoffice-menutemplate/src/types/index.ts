export type IMenuCategoryDetail = {
  name: string
  nameOnFooma: string
  code: string
  maxOrderQty?: number | string
  themeColor: string
  themeColorName?: any
}

export type IListMenuCategoryDetail = {
  name: string
  desc_category: string
  foomaName: string
  code: string
  salesAccountNumber: string
  cogsAccountNumber: string
  discountAccountNumber: string
  themeColor: string
  isActive: boolean
  menuCategoryDetails: IMenuCategoryDetail[]
}

export type IListMenuTemplate = {
  menuTemplateId: string
  isActive: boolean
  menuTemplateName: string
  brandName: string
  salesModeName: string
  totalOutlet: number
}

export type IListOutletCount = {
  outletId: number
  outletName: string
}

export type IListOptionColor = {
  key: string
  value: string
  label: string
  fontColor: string
}

export type IListThemeColor = {
  id: number
  themeColor: string
  themeColorName: string
  fontColor: string
}

export type IPagination = {
  pageIndex: number
  pageSize: number
  search: string
}

export type IPropsGetListBrand = {
  group: string
  status: string
  search: string
}

export type IPropsGetListSalesMode = {
  search: string
  pageSize: number
  pageIndex: number
}

export type GetPriceResponse = {
  data: Array<EditPriceListMenuCategory>
  isInclusive: boolean
  totalData: number
}

//1st
export type EditPriceListMenuCategory = {
  menuCategoryId: string
  menuCategoryName: string
  listMenuCategoryDetail: Array<EditPriceListMenuCategoryDetail>
}
export type EditPriceListMenuCategoryDetail = {
  menuCategoryDetailId: string
  menuCategoryDetailName: string
  listMenu: Array<EditPriceListMenu>
}

//2nd
export type EditPriceListMenu = {
  menuId: number
  menuName: string
  baseMenuPrice: number
  baseMenuPriceAfterTax: number
  baseMenuPriceBeforeTax: number
  menuPrice: number
  menuPriceAfterTax: number
  menuPriceBeforeTax: number
  isshownPos: boolean
  isshownFooma: boolean
  listVariant: Array<EditPriceListVariant>
  seqnum: number
}

//3rd
export type EditPriceListVariant = {
  variantCategoryId: number
  variantCategoryName: string
  variantId: number
  variantName: number
  baseVariantPrice: number
  variantPrice: number
  variantPriceAfterTax: number
  variantPriceBeforeTax: number
  vcvId: string
}

export type IListBrands = {
  brandId: number
  brandName: string
}

export type IListSalesMode = {
  salesModeId: string
  salesModeName: string
}

export type IListOulet = {
  outletId: number
  outletName: string
}

export type IListMenuCategory = {
  id: string
  name: string
}

export type IDetailMenuTemplate = {
  menuTemplateId: string
  menuTemplateName: string
  brandId: number
  outletIds: Array<IListOulet>
  salesModeId: string
  menuCategoryIds: Array<string>
  inclusivePrice: boolean
  copyTemplate?: boolean
  copyMenuTemplateId?: string
  isActive: boolean
  createdDatetime: string
  taxValue: number
  effectiveDate: string
}

export interface optionTax {
  id: number
  value: number
  label: string
}

export type PayloadAddMenuTemplate = {
  menuTemplateName: string
  brandId: number
  outletIds: Array<number>
  salesModeId: string
  menuCategoryIds: Array<string>
  inclusivePrice: boolean
  copyTemplate: boolean
  copyMenuTemplateId: string
  taxValue: number
  effectiveDate: string
  isActive?: boolean
}

export type MenuPriceUpdated = {
  menuId: number
  priceAfterTax: number
  priceBeforeTax: number
  isshownPos: boolean
  isshownFooma: boolean
  seqnum: number
  variants: Array<VariantPriceUpdated>
}

export type VariantPriceUpdated = {
  vcvId: string
  priceAfterTax: number
  priceBeforeTax: number
}
