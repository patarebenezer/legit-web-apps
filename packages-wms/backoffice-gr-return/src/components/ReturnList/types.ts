import type { IListReason, TListExpDate, ITypeProductList } from 'src/types'

export interface IProps {
  options: IListReason[]
  indexSelected: number
  isHasExp: boolean
  isMaintainExp: boolean
  availableOptExpDate: TListExpDate[]
  selectedProduct: ITypeProductList | null
}
