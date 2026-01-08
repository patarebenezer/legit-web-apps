import type { TApiResponseRackByCode, TDataInventory } from 'src/types'

export type TProps = {
  open: boolean
  handleClose: () => void
  selectedRackScan: TApiResponseRackByCode | null
  handleSetSelectedRack: (data: TApiResponseRackByCode | null) => void
  selectedRackScanDestination: TApiResponseRackByCode | null
  handleSetSelectedRackDestination: (data: TApiResponseRackByCode | null) => void
  selectedInventory: TDataInventory | null
  handleSetSelectedInventory: (data: TDataInventory | null) => void
}

export type TForm = {
  textCode: string
}
