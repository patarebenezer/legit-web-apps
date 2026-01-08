import type { IListModule, IPropsAddReason } from 'src/types'

export type ICheckboxChangeParams = {
  checked: boolean
  targetModule: IListModule
}

export type IRadioChangeParams = {
  checked: boolean
  targetModule: IListModule
  moduleSiblings: IListModule[]
}

export interface IProps {
  index: number
  totalModule: number
  currentModule: IListModule
  formModules: IPropsAddReason['modules']
  disabled?: boolean
  onCheckboxChange: (params: ICheckboxChangeParams) => void
  onRadioChange: (params: IRadioChangeParams) => void
}
