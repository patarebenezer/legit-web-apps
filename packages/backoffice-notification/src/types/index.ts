export interface IPropsListNotification {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IListNotification = {
  id: string | null
  name: string | null
  status: string | null
  mobilePhoneCode: string | null
  mobilePhoneNumber: string | null
  email: string | null
  emailFacebook: string | null
  dob: string | null
  gender: string | null
  createdAt: string | null
  isBlocked: any
  memberCode: string
  tier: string
  type: string | null
  schedule: string | null
  customerGroup: string | null
  contentName: string | null
  totalSpending: number | null
  coinBalance: number | null
  isMobilePhoneNumberVerified: boolean | null
}

export type IFormInput = {
  contentName?: string | null | undefined
  type?: string | null | undefined
  schedule?: string | null | undefined
  customerGroup?: any
  headTitle?: string | null | undefined
  senderEmail?: string | null
  description?: string | null | undefined
  image?: string | null | undefined
  thumbnailUrl: string | null
  readButton: string
  launchUrl?: string | null
  buttonText?: string | null
  subject?: string | null
  additionalData?: IAdditionalObj[] | null
  status?: string | null
}

export type IAdditionalObj = {
  keyword?: string
  label?: string
}

export type IApiResponse = {
  data: Array<IListNotification>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsAddNotification {
  contentName?: string | null | undefined
  type?: string | null | undefined | { label: string; value: string }
  schedule?: string | null | undefined
  customerGroup?: any
  senderEmail?: string | null | undefined
  headTitle?: string | null | undefined
  description?: string | null | undefined
  subject?: string | null | undefined
  image?: string | null | undefined
  urlThumbnail: string | null
  readButton: string
  launchUrl?: string | null | undefined
  buttonText?: string | null | undefined
  additionalData?: AdditionalData[]
  status?: string | null | undefined
  imageIconUrl?: string | null
}

export interface AdditionalData {
  keyword?: string
  label?: string
}

export interface IPropsDetailNotification {
  contentName?: string
  type?: string | null | undefined | { label: string; value: string }
  schedule?: Date
  customerGroup?: any
  senderEmail?: string
  headTitle?: string | null | undefined
  description?: string | null | undefined
  image?: string | null | undefined
  launchUrl?: string
  additionalData?: AdditionalData[]
  status?: string
  createdAt?: Date
  updatedAt?: Date
  disableAt?: null
  buttonText?: string | null | undefined
}
export interface CustomerGroup {
  customerGroupId?: string
  customerGroupName?: string
}

export interface IPropsDetailNotificationID {
  notificationId: string
}

export interface IPropsExportFile {
  exportType?: string
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string | undefined
  sortBy?: string
  type?: string
}
