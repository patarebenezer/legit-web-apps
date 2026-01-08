export type IListSite = {
  sitesCode: string
  persona: string
  masterWarehouseId: number
  coverageMasterWarehouseIds: number[]
  masterWarehouseCode: string
  masterWarehouseName: string
}

export interface IState {
  isChangeSiteModalOpen: boolean
  isChangeSiteButtonDisabled: boolean
  siteList: IListSite[]
  selectedSite: IListSite | null
}
