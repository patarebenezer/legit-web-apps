export interface IProps {
  actionOrderNow: () => void
  data: IPropsHangingCart
}

export type IPropsHangingCart = {
  itemTotal: number
  priceTotal: number
}
