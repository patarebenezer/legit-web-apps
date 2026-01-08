export type IListOrganization = {
  id: string
  name: string
  isActive: boolean
  isActiveTalenta: boolean
  talentaId: string
  totalEmployee: number
}

export type IResponseListOrganization = {
  data: IListOrganization[]
  latestUpdate: string
  totalData: number
}

export type IParamsListOrganization = {
  pageIndex: number
  pageSize: number
  name?: string
  isActive?: boolean
  talentaId?: string
}

export type IPayloadUpdateOrganization = {
  id?: string
  isActive: boolean
}
