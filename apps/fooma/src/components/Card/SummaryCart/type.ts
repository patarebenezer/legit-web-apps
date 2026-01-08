export interface IProps {
  data: ICartDetail
  priceData: IDataPriceTotal
}

export type ICartDetail = {
  brandLogo: string
  outletName: string
  priceTotal: number
}

export type IDataPriceTotal = {
  totalOrder: number
}
