export type BrandProps = {
  brandId: number
  brandName: string
}

export type OutletProps = {
  outletId: number
  outletName: string
  outletCode: string
}

export type ListTaskForOutletProps = {
  id: string
  name: string
  kpiType: string
  maxTargeted: number
  startAt: string
  endAt: string
  repeatType: string
  status: string
}

export type kpiProps = {
  label: string
  value: string
}

export type repeatProps = {
  label: string
  value: string
  repeatType?: string
}

export type AddFormProps = {
  name: string
  kpiType: kpiProps | null | string
  maxTargeted: string
  startAt: string
  endAt: string
  repeatType: repeatProps | null | string
  outlets: any
  brands: any
}

export type GetListBrandParams = {
  group?: string
  search?: string
  status?: string
}

export type BrandDataDetailProps = {
  id?: string
  campaignBrandId?: string
  createdAt?: string
  createdBy?: string
  updatedAt?: string
  updatedBy?: string
  deletedAt?: string
  deletedBy?: string
  brandId: number
  externalId: string
  brandGroup: string
  brandName: string
  brandLogo: string
  customWording?: string
  inactiveDatetime?: string
  isActive: boolean
  isDeleted: boolean
}

export type GetListOutletParams = {
  brandIds: number[]
}

export type OutletDataDetailProps = {
  id: string
  outletId: string
  outletName: string
  outletCode: string
  brandId: string
  brandName: string
}

export interface IPropsListOutlet {
  outletId: string
  outletName: string
  outletCode: string
  brandId: string
  brandName: string
}

// export type IListOutlet = {
//   id: string
//   outletId: string
//   outletCode: string
//   brandGroup?: string | null
//   brandName?: string | null
//   brandId?: string | null
//   address?: string | null
//   outletName?: string | null
//   longitude?: number | null
//   latitude?: number | null
//   province?: string | null
//   city?: string | null
//   postalCode?: string | null
//   phone?: string | null
//   whatsappNumber?: string | null
//   outletImage?: string | null
//   outletGroup: string | null
// }

export type IApiResponse = {
  data: Array<IListOutlet>
  meta: {
    totalRowCount: number
  }
  totalData: number
}

export type CreateTaskForOutletParams = {
  name: string
  kpiType: string
  maxTargeted: string
  startAt: string
  endAt: string
  repeatType: string
  brands: any
  outlets: {
    outletId: string
    outletName: string
    brandId: string
    brandName: string
  }[]
}

export type UpdateTaskForOutletParams = {
  name: string
  kpiType: string
  maxTargeted: string
  startAt: string
  endAt: string
  repeatType: string
  brands: any
  outlets: {
    outletId: string
    outletName: string
    outletCode: string
    brandId: string
    brandName: string
  }[]
}

export type GetListBrandOutletParams = {
  pageSize: number
  pageIndex: number
}

export type GetListTaskForOutletParams = {
  search?: string
  pageSize: number
  pageIndex: number
  orderBy: string
  sortBy: string
  exportType?: string
  status?: string
  startAt?: string
  endAt?: string
  repeatType?: string
  kpiType?: string
  name?: string
}

export type GetListTaskForOutletByIdParams = {
  TaskId: string
}

export type GetListOutletByCampaignParams = {
  campaignId: string
}

export type ListBrandByCampaignIdProps = {
  version: number
  createdBy: string
  createdAt: string
  updatedBy: string | null
  updatedAt: string | null
  isDeleted: boolean
  deletedBy: string | null
  deletedAt: string | null
  id: string
  campaignId: string
  brandId: number
  brandName: string
  outletName: string
  isActive: boolean
}

export type IPropsDeleteTask = {
  taskId: string
}

export type IPropsGetListBrand = {
  group: string
  status: string
  search: string
}

export type IListOutlet = {
  id: number
  outletName: string | null
  outletId?: string | null
  outletCode?: string | null
  brandId?: number
  brandName?: string | null
}

export type IListBrand = {
  brandId: number
  brandName: string | null
}
