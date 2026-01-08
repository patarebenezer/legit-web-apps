export interface IProps {
  warehouseId: number | null
  open: boolean
  onClose: () => void
  onSuccessSubmit: () => void
}

export interface IMainMenuDialogProps {
  open: boolean
  onClose: () => void
  setSelectedMenu: React.Dispatch<React.SetStateAction<'scan' | 'manual' | null>>
}

export interface IScanDialogProps {
  open: boolean
  warehouseId: number | null
  onClose: () => void
}

export interface IManualFormDialogProps {
  open: boolean
  onClose: () => void
  inventory: any
  setInventory: React.Dispatch<any>
  setSelectedMenu: React.Dispatch<React.SetStateAction<'scan' | 'manual' | null>>
  onSuccessSubmit: () => void
  isClosingModal: boolean
  setIsClosingModal: React.Dispatch<React.SetStateAction<boolean>>
}
