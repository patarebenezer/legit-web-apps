import { EditorState } from 'draft-js'

export type BrandProps = {
  brandId: number
  brandName: string
}

export type OutletProps = {
  outletId: number
  outletName: string
}

export type ListCampaignProps = {
  id: string
  campaignName: string
  campaignProgram: string
  startDate: string
  endDate: string
  status: string
}

export type ProgramProps = {
  label: string
  value: string
}

export type VoucherProps = {
  voucherId: string
  voucherName: string
}

export type MissionProps = {
  id?: string
  missionName: string
  validTo: string
  validFrom: string
  missionId?: string
}

export type AddFormProps = {
  campaignName: string
  program: ProgramProps | null
  vouchers: VoucherProps[]
  missions: MissionProps[]
  brands: BrandDataDetailProps[]
  outlets: OutletDataDetailProps[]
  startDate: string
  endDate: string
  startTime: string
  endTime: string
  shift1: boolean
  shift2: boolean
  days: string[]
  minTarget: number
  isSetMinTargetProgramUsage: boolean
  schemaDetail: {
    htmlValue: string
    editorState: EditorState
  }
  sellingScript: {
    htmlValue: string
    editorState: EditorState
  }
}

export type UpdateFormProps = {
  campaignId: string
  campaignName: string
  program: ProgramProps | null
  voucher: any
  mission: MissionProps[]
  brands: BrandDataDetailProps[]
  outlets: OutletDataDetailProps[]
  outletData: {
    id: string
    outletId: number
    outletCode: string
    outletName: string
  }[]
  brandData: {
    id: string
    brandId: number
    brandName: string
  }[]
  startDate: string
  endDate: string
  startTime: string
  isDraft: boolean
  endTime: string
  shift1: boolean
  shift2: boolean
  days: string[]
  minTarget: number
  isSetMinTargetProgramUsage: boolean
  campaignDays: {
    id: string
    dayName: string
    dayId: number
  }[]
  schemaDetail: {
    htmlValue: string
    editorState: EditorState
  }
  sellingScript: {
    htmlValue: string
    editorState: EditorState
  }
  isActive: boolean
  defaultIsActive: boolean
}

export type GetListBrandParams = {
  group?: string
  search?: string
  status?: string
}

export type BrandDataDetailProps = {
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
  id: number | string
  outletId?: number | string
  outletCode: string
  outletName: string
}

export type CreateCampaignParams = {
  campaignName: string
  campaignProgram: string
  referenceIds: string[]
  outlets: {
    outletId: string | number
    outletName: string
    outletCode: string
  }[]
  brands: {
    brandId: number
    brandName: string
  }[]
  vouchers: VoucherProps[]
  missions?: MissionProps[]
  startDate: string
  startTime: string
  endDate: string
  endTime: string
  shift1: boolean
  shift2: boolean
  days: string[]
  minTarget: number
  isSetMinTargetProgramUsage: boolean
  schemaDetail: string
  scriptSelling: string
  isDraft: boolean
}

export type UpdateCampaignParams = {
  campaignId: string
  campaignName: string
  campaignProgram: string
  references: {
    campaignReferenceId: string
    referenceId: string
    isActive: boolean
  }[]
  outlets: {
    campaignOutletId: any
    outletId: string | number
    outletName: string
    outletCode: string
    isActive: boolean
  }[]
  brands: {
    campaignBrandId: string
    brandId: number
    brandName: string
    isActive: boolean
  }[]
  startDate: string
  startTime: string
  endDate: string
  endTime: string
  shift1: boolean
  shift2: boolean
  days: {
    campaignDayId?: string
    dayId: string
    isActive: boolean
  }[]
  voucher: VoucherProps[]
  mission: MissionProps[]
  minTarget: number
  isSetMinTargetProgramUsage: boolean
  schemaDetail: string
  scriptSelling: string
  isDraft: boolean
  isActive: boolean
}

export type GetListCampaignParams = {
  search: string
  pageSize: number
  pageIndex: number
  orderBy: string
  sortBy: string
}

export type GetListBrandByCampaignParams = {
  campaignId: string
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
  isActive: boolean
}

export type ListOutletByCampaignIdProps = {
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
  outletId: number
  outletCode: string
  outletName: string
  outletQr: string
  isActive: boolean
}

export type DuplicateCampaignParams = {
  campaignId: string
}

export type DetailCampaignType = {
  id: string
  campaignName: string
  campaignProgram: string
  startDate: string
  startTime: string
  endDate: string
  endTime: string
  shift1: boolean
  shift2: boolean
  minTarget: number
  isDraft: boolean
  isSetMinTargetProgramUsage: boolean
  schemaDetail: string
  scriptSelling: string
  outlets: {
    id: string
    outletId: number
    outletCode: string
    outletName: string
  }[]
  brands: {
    id: string
    brandId: number
    brandName: string
  }[]
  campaignDays: {
    id: string
    dayName: string
    dayId: number
  }[]
  referenceIds: string[]
  references: {
    id: string
    referenceId: string
  }[]
  voucher: VoucherProps[]
  isAlreadyRead: boolean
  status: string
  submitDateTime: string | null
  isActive: boolean
}

export type IListMission = {
  id: string
  missionName: string
  missionId: string
  missionType: string
  activation: string
  validFrom: string
  duplicate?: string | null
  validTo: string
  expiredMission: number
  missionStructure: string
  status: string
  customerGroups: string
  customerTiers: string
  excludeCustomerGroups?: string | null
  tierName?: string | undefined
  voucher: VoucherProps[]
}

export type IApiResponse = {
  data: Array<IListMission>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsListMisson {
  limit?: number | null
  orderBy?: string | null
  pageIndex?: number | null
  search?: string | null
  sortBy?: string | null
}

export interface IPropsListVoucher {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export interface PaginationState {
  pageIndex: number
  pageSize: number
}
