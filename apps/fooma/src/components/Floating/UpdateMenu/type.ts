export interface IProps {
  actionAddToCart: () => void
  actionDecrease: () => void
  actionIncrease: () => void
  basePrice: number
  isValidated: boolean
  price: number
  qty: number
  loading?: boolean
}
