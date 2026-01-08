export type IListShortVideo = {
  title: string
  storyId?: string
  caption: string
  linkUrl: string
  urlVideo: string
  urlThumbnail: string
  position: number | null
  ctaButton: string
  startDate: string
  endDate: string
  status: string
  brandsId?: any
  brandId: number | null
  action?: string
  brandsName?: any
  preferenceId: any
  preferenceName: any
  customerGroup: any
  excludeCustomerGroup: any
}

export type IApiResponse = {
  data: Array<IListShortVideo>
  meta: {
    totalRowCount: number
  }
  total: number
}
export interface IPropsList {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IPropsDeleteShortVideo = {
  storyId: string
}

export interface IPropsShortVideo {
  contentId?: string | null
  contentName: string | null
  linkUrl?: string | null
  type?: string | null
  urlImage?: string | null
  status?: string | null
  textButton?: string | null
  description?: string | null
}

export type IPropsGetListBrand = {
  group: string
  status: string
  search: string
}

export interface IPropsListCustomerGroup {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export interface IPropsListPreferences {
  preferenceId: number | null
  category: string
  preferenceItem: string
  search: string
}

export type IListHistory = {
  storyCommentId: string
  memberCode: string
  memberName: string
  memberPhone: string
  tier: string
  hide?: boolean
  comment: string
  createdAt: string
  updatedAt: string
  action?: string
}

export interface IPropsExportFile {
  exportType?: string
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string | undefined
  sortBy?: string
  storyId?: string
  type?: string
}

export interface IPropsHide {
  storyCommentId: string
}
