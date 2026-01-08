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

export type IPropsPopUpPWA = {
  popUpTitle: string | null
  validFrom: string | null
  validTo: string | null
  imageUrl: string | null
  brands: any
  outlets: any
  status: string | null
}

export type IListBrand = {
  brandId: number
  brandName: string | null
}

export type IListPopUpPWA = {
  popUpId: string
  popUpTitle: string
  brandNames: string
  outletNames: string
  validFrom: string
  validTo: string
  status: string
}

export type IListOutlet = {
  id: number
  brandName: string | null
  outletName: string | null
  outletCode: string | null
}

export type IPropsDeletePopUpPWA = {
  id: string | null
}

export type IPropsGetListBrand = {
  group: string
  status: string
  search: string
}

export interface IPropsList {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}
