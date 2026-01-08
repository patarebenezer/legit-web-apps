import type { IListReason, ITypeDetailProduct } from 'src/types'

export interface IProps {
  parentIndex: number
  options: IListReason[]
  onSelectOption: (_value: string) => void
  onUnselectOption: (_value: string) => void
  removeParent: (_index: number) => void
  disablEdButtonRemove: boolean
  detailProductApi: ITypeDetailProduct | null
}
