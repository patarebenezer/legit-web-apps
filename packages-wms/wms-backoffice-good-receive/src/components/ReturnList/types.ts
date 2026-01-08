import type { IListReason } from 'src/types'

export interface IProps {
  disabled?: boolean
  canManage: boolean
  options: IListReason[]
  initialSelectedOptions?: string[]
}
