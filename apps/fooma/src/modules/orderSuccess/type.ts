export interface IProps {
  baseUrl: string
  outletId: number
  transId: string
}

export type IPropsHangingCart = {
  carts: { cartId: string }[]
  itemTotal: number
  priceTotal: number
}
