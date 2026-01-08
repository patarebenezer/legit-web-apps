import type { IListReason } from 'src/types'

export type TReturnListHandle = {
  addMoreReturnForm: () => void
}

export interface IProps {
  /** @default false */
  useExpiredDateDatepicker?: boolean
  expiredDate?: string
  /** @default false */
  showExpiredDate?: boolean
  canManage: boolean
  options: IListReason[]
  initialSelectedOptions?: string[]
  isSuccessRegisterTransferIn: boolean
}
