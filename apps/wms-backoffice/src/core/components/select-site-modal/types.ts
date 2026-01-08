export type IListSite = {
  sitesCode: string
  persona: string
  masterWarehouseId: number
  coverageMasterWarehouseIds: number[]
  masterWarehouseCode: string
  masterWarehouseName: string
}

export type IFormValues = {
  selectedSite: IListSite | null
}
