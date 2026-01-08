import type { IListReason, ITypeDetailProduct } from 'src/types'

export interface IProps {
  disablEdButtonRemove: boolean
  detailProductApi: ITypeDetailProduct | null
  options: IListReason[]
  onSelectOption: (_value: string) => void
  onUnselectOption: (_value: string) => void
}
