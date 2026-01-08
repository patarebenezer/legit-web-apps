export type IListContent = {
  contentId: string
  contentName: string
  content: string
  status: string
  action?: string
}

export interface IPropsListContent {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IApiResponse = {
  data: Array<IListContent>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsContent {
  contentId?: string | null
  contentName: string | null
  linkUrl?: string | null
  type?: string | null
  urlImage?: string | null
  status?: string | null
  textButton?: string | null
  description?: string | null
}

export type IPropsDeleteContent = {
  contentId: string
}
