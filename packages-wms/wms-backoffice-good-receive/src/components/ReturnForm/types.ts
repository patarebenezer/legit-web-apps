import type { FieldArrayWithId, UseFieldArrayRemove } from 'react-hook-form'
import type { IListReason, IPropsReturnGoodsReceiveFormInput } from 'src/types'

export interface IProps {
  field: FieldArrayWithId<IPropsReturnGoodsReceiveFormInput, 'returnList', 'id'>
  canManage: boolean
  disabled?: boolean
  parentIndex: number
  options: IListReason[]
  initialSelectedOptions?: string[]
  onSelectOption: (_value: string) => void
  onUnselectOption: (_value: string) => void
  removeParent: UseFieldArrayRemove
}
