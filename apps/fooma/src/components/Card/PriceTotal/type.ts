export interface IProps {
  data: IDataPriceTotal
}

export type IDataPriceTotal = {
  promo: number
  serviceOtherFees: number
  subtotal: number
  tax: number
  totalOrder: number
}
