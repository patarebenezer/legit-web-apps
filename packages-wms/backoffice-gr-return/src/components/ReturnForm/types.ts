import type { IListReason, TListExpDate } from 'src/types'

export interface IProps {
  parentIndex: number
  options: IListReason[]
  removeParent: (_index: number) => void
  indexSelected: number
  dataFields: any
  availableOptExpDate: TListExpDate[]
  isMaintainExp: boolean
  isHasExp: boolean
}
