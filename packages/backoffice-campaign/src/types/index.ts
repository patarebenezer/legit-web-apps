export enum OrderBy {
  createdAt = 'createdAt',
  updatedAt = 'updatedAt'
}

export enum SortBy {
  ASC = 'asc',
  DESC = 'desc'
}

export type TCampaignButton = {
  type: string
  text: string
  link: string
  buttonBackgroundColor?: string
  buttonFontColor?: string
}

export type TGetCampaignListParams = {
  orderBy: OrderBy
  limit: number
  pageIndex: number
  search?: string
  sortBy: SortBy
}

export type TCampaignMutation = {
  name: string
  path: string
  headerImage: string
  title: string
  description: string
  backgroundColor: string
  titleDescriptionColor: string
  backgroundImage: string
  validFrom: string
  validTo: string
  status: string
  customerGroupId: any
  excludeCustomerGroupId: any
  tierId: any
  tierName: any
  brandsId: any
  buttons: TCampaignButton[]
}

export type TCampaign = TCampaignMutation & {
  campaignId?: string
}

export enum ButtonCampaignType {
  FOOMA = 'FOOMA',
  SHOPEFOOD = 'SHOPEFOOD',
  GOFOOD = 'GOFOOD',
  GRABFOOD = 'GRABFOOD',
  INSTAGRAM = 'INSTAGRAM',
  TIKTOK = 'TIKTOK',
  CUSTOM = 'CUSTOM'
}

export enum BACKGROUND_TYPE {
  image = 'IMAGE',
  color = 'COLOR'
}
