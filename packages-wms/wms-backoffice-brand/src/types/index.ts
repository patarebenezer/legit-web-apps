export interface IPropsListBrand {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
  brandCode?: string | null
  brandName?: string | null
  sitesCode?: string | null
}

export type IParamsExport = {
  code?: string | null
  name?: string | null
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListBrand[]
}

export type IListBrand = {
  brandId: string
  brandCode: string
  brandName: string
  sitesId: string
  sitesCode: string
  sitesName: string
}

export type IFormInput = {
  brandCode: string
  brandName: string
  sites: IListSite | null
}

export type IParamsUpdate = {
  brandName: string
}

export type IApiDetaiBrandResponse = {
  data: IListBrand
}

export type FileProp = {
  name: string
  type: string
  size: number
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

export type TParamsAdd = {
  brandCode: string
  brandName: string
  sitesId: string
}
export type TDetail = {
  brandId: string
  brandCode: string
  brandName: string
  sitesId: string
  sitesCode: string
  sitesName: string
}
