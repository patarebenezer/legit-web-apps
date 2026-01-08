export interface IPropsList {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
  reservationDate?: string | null
  brandId?: number | null
  outletId?: string | null
}

export type IListReservation = {
  reservationId?: string
  visitTime: string
  status: string
  customerName: string
  customerId: string
  pax: number
  tierName: string
  tierId: string
  userId: string
  tags: any
  phoneNumber: string
  verified: boolean
  waConfirmation: boolean
  waReminder: boolean
  waThankYou: boolean
  tables: any
  sendWA: boolean
}

export type IApiResponse = {
  data: Array<IListReservation>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsListTableWA {
  type?: string | null
  sentTime?: string | null
  status?: string | null
}

export interface IPropsReservationEsb {
  reservationId?: string | null
  purpose?: string | null
  visitPurposeId?: string | null
  tableId?: string | null
  timeAvailable?: string | null
}

export interface IPropsListTableStatus {
  visitTime?: string | null
  customerName?: string | null
  phoneNumber?: string | null
  pax?: string | null
  table?: string | null
}

export interface IPropsListVisitPurpose {
  visitPurposeID: string
  visitPurposeName: string | null
}

export interface IPropsListTable {
  tableID: string
  tableName: string | null
  tableSectionName: string | null
}

export interface IPropsListTimeAvailablee {
  time: string
  available: boolean
}

export type IPropsGetListBrand = {
  group: string
  status: string
  search: string
}

export type IPropsRecomendation = {
  reservationId: string
  customerId: string
}

export type IPropsMessage = {
  reservationId: string
  customerId: string
  messageType: string
}

export type IPropsDetail = {
  customerId: string
}

export type IPropsDetailReservation = {
  reservationId: string
}
