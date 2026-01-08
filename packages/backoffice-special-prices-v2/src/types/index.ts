export type IListOutletCount = {
  id: number
  name: string
}
export interface IRequestListMenuTemplate {
  search: string
  pageSize: number
  pageIndex: number
  isActive?: boolean
}

export interface IResponseListMenuTemplate {
  brandName?: string
  isActive?: boolean
  menuTemplateId: string
  menuTemplateName: string
  salesModeName?: string
  totalOutlet?: number
}

export interface IResponseListCustomerGroup {
  id: string
  groupName: string
}

export interface IRequestListOutletbyMenuTemplate {
  pageSize: number
  pageIndex: number
}

export interface IResponseListMenubyMenuTemplate {
  id: string
  productName: string
  productShortName: string
  menuCode: string
  category: string
  categoryId: string
  categoryDetail: string
  categoryDetailId: string
  price: number
  menuTemplateDetailId: string
  specialPrice: number
  maxUsage: number
}

export interface IResponseListOutletbyMenuTemplate {
  outletId: number
  outletName: string
}

export interface IRequestAddSpecialPrice {
  menuTemplateId: string
  outletIds: number[]
  groups: string[]
  specialPriceDays: string[]
  specialPriceType: string
  startDate: string
  endDate: string
  isAllDays: boolean
  specialPriceTimes: ISpecialPriceTime[]
  specialPriceDetails: ISpecialPriceDetail[]
  isActive: boolean
  specialPriceValue: number | null
}

export interface ISpecialPriceTime {
  startTime: string
  endTime: string
}

export interface ISpecialPriceDetail {
  menuTemplateDetailId: string
  specialPrice: number
  maxUsagePerOrder: number
}

export interface IListSpecialPrice {
  id: string
  menuTemplate: string
  startDate: string
  endDate: string
  outletCount: number
  active: boolean
}

export type IApiResponseListSpecialPrice = {
  data: Array<IListSpecialPrice>
  totalData: number
  pageSize: number
  pageIndex: number
}

export interface IPropsListSpecialPrice {
  search: string
  pageSize: number
  pageIndex: number
}

export interface IPropsResponseDetailOutlet {
  id: number
  name: string
}

export interface IPropsResponseDetailMenu {
  id: string
  productName: string
  productShortName: string
  menuCode: string
  category: string
  categoryId: string
  categoryDetail: string
  categoryDetailId: string
  price: number
  menuTemplateDetailId: string
  specialPrice: number
  maxUsagePerOrder: number
}
export interface IPropsResponseDetailSpecialPrice {
  menuTemplateId: string
  customerGroups: string[]
  startDate: string
  endDate: string
  specialPriceDays: string[]
  outlets: IPropsResponseDetailOutlet[]
  specialPriceTimes: ISpecialPriceTime[]
  specialPriceType: string
  specialPriceValue: null | number
  details: IPropsResponseDetailMenu[]
  createdBy: string
  createdAt: string
  updatedBy: string
  updatedAt: string
  isActive: boolean
}
