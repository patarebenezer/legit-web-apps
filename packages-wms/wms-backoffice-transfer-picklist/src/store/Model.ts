import { IProductList } from 'src/types'
export interface Istate {
  filter: {
    group: string
    status: string
    limit: number
    page: number
  }
  selectedProduct: IProductList
}
