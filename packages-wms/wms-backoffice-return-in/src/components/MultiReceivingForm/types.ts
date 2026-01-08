/* Type Imports */
import type { TListExpiredDate } from 'src/types'

export interface IProps {
  parentIndex: number
  options: TListExpiredDate[]
  /** @default false */
  disabled?: boolean
  showDeleteButton: boolean
  onDeleteButtonClick: (parentIndex: number) => void
}
