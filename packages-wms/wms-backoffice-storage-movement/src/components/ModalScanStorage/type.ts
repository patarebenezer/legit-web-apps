import { TApiResponseRackByCode } from 'src/types'

export type TProps = {
  open: boolean
  handleClose: () => void
  toggleRegisterModal: () => void
  toggleMoveModal: () => void
  handleSetSelectedRack: (data: TApiResponseRackByCode | null) => void
  selectedRackScan: TApiResponseRackByCode | null
}

export type TForm = {
  rackCode: string
}
