export type IMenuCategoryDetail = {
  name: string
  nameOnFooma: string
  code: string
  themeColor: string
  themeColorName: string
  id: number
  fontColor: string
  maxOrderQty?: number | string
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

export type IMenuCategoryDetails = {
  id: string
  name: string
  nameOnFooma: string
  code: string
  maxOrderQty: number
  ThemeColor: string
  createdAt: string
  updatedAt: string
  isDeleted: boolean
  deletedAt: string
  menuCategory: string
}

export type IListMenuCategory = {
  id: string
  name: string
  desc_category: string
  externalId: string
  createdAt: string
  updatedAt: string
  foomaName: string
  code: string
  salesAccountNumber: string
  cogsAccountNumber: string
  discountAccountNumber: string
  themeColor: string
  isActive: boolean
  isDeleted: boolean
  deletedAt: string
  menuCategoryDetails: IMenuCategoryDetails[]
}

export type IPayloadListMenuCategory = {
  data: IListMenuCategory[]
  totalData: number
  totalPages: number
  pages: number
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
}

export type IFormMenuCategory = {
  menuCategoryName: string
  menuCategoryCode: string
  menuCategoryOnFooma: string
  salesAccountNumber: string
  cogsAccountNumber: string
  discountAccountNumber: string
  themeCategoryOnPOS: string
  themeOptionCategoryOnPOS: string
  menuCategoryDetails: IMenuCategoryDetail[]
}
export type IFormMenuCategoryEdit = {
  name: string
  menuCategoryCode: string
  menuCategoryOnFooma: string
  salesAccountNumber: string
  cogsAccountNumber: string
  discountAccountNumber: string
  themeCategoryOnPOS: string
  themeOptionCategoryOnPOS: string
  menuCategoryDetails: IMenuCategoryDetail[]
}
