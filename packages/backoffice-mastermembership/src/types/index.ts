export interface IPropsListMasterMembership {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IListMasterMembership = {
  id: string
  tierName: string
  level: number | null
  minSpending: number | null
  minFrequency: number | null
  urlImage: string | null
  specialTier: boolean | null
  totalMember: number | null
  totalMemberThisMonth: number | null
}

export type IApiResponse = {
  data: Array<IListMasterMembership>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsAddMasterMembership {
  tierName: string | null
  level: number | null
  minSpending: number | null
  minFrequency: number | null
  urlImage: string | null
  specialTier: boolean | null
  birthdayDiscount: number | null
  anniversaryDiscount: number | null
  discMinTransaction: number | null
  discBaseOn: string | null
  discBaseOnValue: number | null
  discMax: number | null
  welcomeCoin: number | null
  specialPartnerBenefit: boolean | null
  monetaryPartnerBenefit: boolean | null
  birthdayTreat: boolean | null
  coinLongevity: number | null
  priorityQueue: boolean | null
  advanceReservation: boolean | null
  valleyParking: boolean | null
  placementPriority: boolean | null
  nonMonetaryPartnerBenefit: boolean | null
  exclusiveInvitation: boolean | null
  benefitOptions: any
}

export type IPropsUpdateMasterMembership = {
  tierName: string | null
  level: number | null
  minSpending: number | null
  minFrequency: number | null
  urlImage: string | null
  specialTier: boolean | null
  birthdayDiscount: number | null
  anniversaryDiscount: number | null
  discMinTransaction: number | null
  discBaseOn: string | null
  discBaseOnValue: number | null
  discMax: number | null
  welcomeCoin: number | null
  specialPartnerBenefit: boolean | null
  monetaryPartnerBenefit: boolean | null
  birthdayTreat: boolean | null
  coinLongevity: number | null
  priorityQueue: boolean | null
  advanceReservation: boolean | null
  valleyParking: boolean | null
  placementPriority: boolean | null
  nonMonetaryPartnerBenefit: boolean | null
  exclusiveInvitation: boolean | null
  benefitOptions: any
}

export type IData = {
  tierName: string | null
  level: number | null
  minSpending: number | null
  minFrequency: number | null
  urlImage: string | null
  specialTier: boolean | null
  birthdayDiscount: number | null
  anniversaryDiscount: number | null
  discMinTransaction: number | null
  discBaseOn: string | null
  discBaseOnValue: number | null
  discMax: number | null
  welcomeCoin: number | null
  specialPartnerBenefit: boolean | null
  monetaryPartnerBenefit: boolean | null
  birthdayTreat: boolean | null
  coinLongevity: number | null
  priorityQueue: boolean | null
  advanceReservation: boolean | null
  valleyParking: boolean | null
  placementPriority: boolean | null
  nonMonetaryPartnerBenefit: boolean | null
  exclusiveInvitation: boolean | null
  benefitOptions: any
}
export interface IPropsListTier {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}
export interface IPropsListTransaction {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IListTransaction = {
  menuName: string
  quantity: number
  total: number
  brand: string
  outlet: string
  paymentType: number | null
  status: string
  orderId: string
  orderDate: string
  transactionType: string
  menuId: string
}

export type IApiTransactionResponse = {
  data: Array<IListTransaction>
  meta: {
    total: number
  }
  total: number
}

export interface IPropsListCoins {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IListCoins = {
  orderId: string
  orderDate: string
  type: string
  transactionId: string | null
  totalCoin: number | null
}

export type IApiCoinsResponse = {
  data: Array<IListCoins>
  meta: {
    total: number
  }
  total: number
}
