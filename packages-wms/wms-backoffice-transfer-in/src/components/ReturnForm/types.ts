import type { UseFieldArrayRemove } from 'react-hook-form'
import type { IListReason } from 'src/types'

export interface IProps {
  /** @default false */
  useExpiredDateDatepicker?: boolean
  expiredDate?: string
  /** @default false */
  showExpiredDate?: boolean
  canManage: boolean
  parentIndex: number
  options: IListReason[]
  onSelectOption: (_value: string) => void
  onUnselectOption: (_value: string) => void
  removeParent: UseFieldArrayRemove
  isSuccessRegisterTransferIn: boolean
}
