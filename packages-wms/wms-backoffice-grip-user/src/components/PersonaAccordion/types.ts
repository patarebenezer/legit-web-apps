import type { IListPersona } from 'src/types'

export interface IProps {
  index: number
  totalPersona: number
  currentPersona: IListPersona
  activeWarehouseIds: number[]
  disabled?: boolean
  onCheckboxChange: (_e: React.ChangeEvent<HTMLInputElement>, _id: number) => void
  onAllCheckboxChange: (_e: React.ChangeEvent<HTMLInputElement>, _persona: IListPersona) => void
}
