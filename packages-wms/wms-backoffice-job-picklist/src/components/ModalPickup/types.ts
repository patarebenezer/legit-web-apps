/* Type Imports */
import type { IApiInventoryResponse, IListMasterProduct } from 'src/types'

export type IProps = {
  open: boolean
  onClose: () => void
  onInventorySearch: (_uniqueCode: string) => void
  onPickUp: (_qtyPick: number) => void
  onExited?: () => void
  selectedRow: IListMasterProduct | null
  isPickUpLoading: boolean
  isPickUpSuccess: boolean
  isInventoryFetching: boolean
  inventory: IApiInventoryResponse['data'] | null
}

export type IFormValues = {
  qtyPick?: string | number
  uniqueCode: string
}
