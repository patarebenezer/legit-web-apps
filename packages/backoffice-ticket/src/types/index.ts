export type IListTicket = {
  eventId: string
  ticketId: string
  status: string
  eventName: string
  ticketName: string
  id: string
  position: number
  urlLinkIndonesia: string
  urlLinkForeigner: string
  urlImage: string
  action?: string
}

export type IListTicketHistory = {
  transactionDate: string
  transactionId: string
  memberCode: string
  memberName: string
  ticketName: string
  ticketPrice: number
  totalTicket: string
  totalAmount: string
  paymentName: string
  status: string
}

export type IListMember = {
  memberCode?: string | null
  memberName?: string | null
  totalTicket?: string | null
}

export type IListCheckIn = {
  id: string
  createdAt: string
  memberCode: string
  memberName: string
  status: string
  totalTicket?: string | null
}

export type IListEvent = {
  id: string
  name: string
  startDatetime: string
  endDatetime: string
  status: string
}

export interface IPropsListEvent {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
  createdAt?: string | null
  id?: string | null
  name?: string | null
}

export interface IPropsListTicket {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IApiResponse = {
  data: Array<IListTicket>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsExportFile {
  type?: string
  exportType?: string
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string | undefined
  sortBy?: string
}

export type IPropsTicket = {
  status: string
  eventName: string
  ticketId?: string
  eventId?: string
  ticketName: string
  type: string
  position: number | undefined
  maxPerCustomer: number | undefined
  quota: number | undefined
  price: number | undefined
  urlLinkIndonesia: string
  urlLinkForeigner: string
  urlImage?: any
  memberTiers: any
  description: any
  customerGroups: any
  excludeCustomerGroups: any
  urlListImage?: any
  ticketCategoryName: string
  ticketCategoryId: string
}

export type IPropsLanding = {
  hasLandingPage: boolean
}

export type IPropsEvent = {
  eventId?: string
  ticketId?: string | undefined
  status: string
  isBigEvent: boolean
  eventName: string
  locationName: string
  urlImage?: any
  longitude: string
  latitude: string
  startDatetime: string
  endDatetime: string
  // description: string
}
