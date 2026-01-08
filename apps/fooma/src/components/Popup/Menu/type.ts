export interface IProps {
  actionClose: () => void
  actionSelect: (_val: string) => void
  data: IItemCategory[]
  isOpen: boolean
  activeMenu: string
}

export type IItemCategory = {
  name: string
}
