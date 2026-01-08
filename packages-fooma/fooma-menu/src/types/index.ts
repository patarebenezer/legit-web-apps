export interface IErrorParse {
  status: number
  message: string
}

export interface IPayloadGetListPayment {
  outletCode: string
}

export interface IPayloadOrderPayment {
  phoneNumber: string
  paymentMethodID: string
  transId: string
  useCoin: boolean
  voucherProgramIds: []
}

export interface IPayloadGetListDineInMenu {
  outletCode: string
  companyCode: string
  dataTransId: string
  isFetch?: boolean
}

export interface IPayloadGetListDineInVariant {
  productId: string
  outletId: number
  visitPurpose: string
  visitPurposeId: string
}

export interface IPayloadPostAddToCardDineIn {
  brandId: number
  outletId: number
  transactionTypeValue: string
  productQty: number
  productId: string
  note: string
  transId: string
  variants: IParamsProductVariant[]
  platform?: string
  visitPurpose: string
  visitPurposeId: string
}

export type IParamsProductVariant = {
  variantId: number
  variantQty: number
}

export interface IPayloadGetOutletId {
  outletCode: string
}

export interface IPayloadGetDetailCartItem {
  cartItemId: string
}

export interface IPayloadUpdateDetailCartItem {
  cartItemId: string
  productQty: number
  note: string
  variants: IParamsProductVariant[]
}

export interface IPayloadGetDetailCart {
  cartId: string
}

export interface IPayloadGetPriceTotal {
  cartId: string
}

export interface IPayloadUpdateCartQty {
  cartItemId: string
  qty: number
}

export type IPayloadDeleteItemCart = {
  cartItemId: string
}

export type IPayloadOrderMenu = {
  cartId?: string
  orderNow?: IPayloadPostAddToCardDineIn
}

export type IPayloadAllCart = {
  filterByTransID: string
  transID: string
  transactionTypeValue: string
}

export type IPayloadCartSummary = {
  filterByTransID: string
  transID: string
}

export type IPayloadPaymentStatus = {
  filterByTransID: string
  transID: string
}

export interface IPayloadAfterPaid {
  transId: string
}

export interface IPayloadGetSummaryPotentialCoins {
  cartId: string
}

export interface IPayloadGetStatusTransId {
  transId: string
  companyCode: string
}

export interface IPayloadSendEBill {
  mobilePhoneNumber: string
  transId: string
}

export interface IPayloadCancelPayment {
  transId: string
}

export interface IPayloadGetBrandInfo {
  brandId: string
}

export interface IPayloadHangingData {
  mustCalculate: boolean
  outletId: number
  statutesSubmitted: string
  statutesWaiting?: string
  transactionTypeValues: string
  transId: string
  lifestyle: boolean
}

export interface IPayloadGetCalculatePriceTotal {
  cartId: string
  useCoin: boolean
  voucherProgramIds: string[]
}

export interface IPayloadSubmitFeedback {
  cartId: string
  rateValue: number
  isSatisfied: boolean
  tagIds: string[]
}

export interface IPayloadRecommendation {
  outletCode: string
  visitPurpose: string
  visitPurposeId: string
}

export interface IPayloadGetSyncOrder {
  companyCode: string
  outletCode: string
  transId: string
  outletId: number
  brandId: number
  platform: string
}

export interface IPayloadDeleteCart {
  cartIds: string[]
}

export interface IPayloadDowloadEbill {
  transId: string
}

export interface IPayloadApplyMember {
  transId: string
  phoneNumber: string | undefined
  companyCode: string | undefined
  outletCode: string | undefined
}

export interface IParamsGetGuestQuestion {
  companyCode: string
  outletCode: string
  transId: string
}

export interface IParamsGetPopUp {
  brandId: number
  outletId: number
}
