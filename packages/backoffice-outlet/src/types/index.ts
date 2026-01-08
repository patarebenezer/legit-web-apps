export interface IPropsListOutlet {
  outletName: string
  brandName: string
  brandGroup: string
  city: string
  search: string
  limit: number
  offset: number
}

export type IFormInput = {
  outletId: number
  isAvailableForPickUpSchedule: boolean
  maxPickUpDays: number | null | undefined
  pickUpScheduleTimes: any
}

export type IListOutlet = {
  outletId: number
  outletCode: string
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
}

export type IApiResponse = {
  data: Array<IListOutlet>
  meta: {
    totalRowCount: number
  }
  totalData: number
}
export interface IPropsAddOutlet {
  group: string
  outletName: string
  fullAddress: string
  province: string
  city: string
  postalCode: string
  longitude: number | null
  latitude: number | null
  whatsApp: string
  mapUrl: string | null
  instagramAccount: string | null
  phone: string
  email: string
  image: string
  isActive: boolean
  brands: any
  descriptionTitle: string | null
  benchmark: string | null
  description: string | null
  urlReservation: string | null
  urlPdfMenu: string | null
}

export type IPropsGetListBrand = {
  group: string
  status: string
  search: string
}

export type IPropsUpdateOutlet = {
  outletId: number
  outletGroup: string
  image: string | null
  descriptionTitle: string | null
  description: string | null
  mapUrl: string | null
  instagramAccount: string | null
  urlReservation: string | null
  benchmark: string | null
  urlPdfMenu: string | null
}

export type IData = {
  outletId: number
  outletCode: string
  address: string
  outletName: string
  longitude: number | null
  image: string
  latitude: number | null
  outletGroup: string
  mapUrl: string | null
  benchmark: string | null
  instagramAccount: string | null
  province: string
  city: string
  postalCode: string
  phone: string
  email: string
  whatsappNumber: string
  outletImage: string
  isActive: false
  brands: any
  descriptionTitle: string | null
  description: string | null
  urlReservation: string | null
  urlPdfMenu: string | null
}

export type IPropsUpdateBussinessHours = {
  sundayFrom: string
  mondayFrom: string
  tuesdayFrom: string
  wednesdayFrom: string
  thursdayFrom: string
  fridayFrom: string
  saturdayFrom: string
  sundayTo: string
  mondayTo: string
  tuesdayTo: string
  wednesdayTo: string
  thursdayTo: string
  fridayTo: string
  saturdayTo: string
  outletId?: number
}

export type IDataBussinessHours = {
  sundayFrom: string
  mondayFrom: string
  tuesdayFrom: string
  wednesdayFrom: string
  thursdayFrom: string
  fridayFrom: string
  saturdayFrom: string
  sundayTo: string
  mondayTo: string
  tuesdayTo: string
  wednesdayTo: string
  thursdayTo: string
  fridayTo: string
  saturdayTo: string
  outletId?: number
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

export type IListWA = {
  name: string | null
  content: string | null
  id: string
}

export type IDataWA = {
  name: string | null
  content: string | null
  outletId: number
}
