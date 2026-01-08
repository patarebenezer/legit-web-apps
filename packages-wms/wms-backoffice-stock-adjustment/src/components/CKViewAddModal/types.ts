import { IResAddProductInventories } from 'src/types'
export interface IProps {
  open: boolean
  onClose: () => void
  inventoryAdjustmentId: string
  onAddProduct?: (_val: IResAddProductInventories) => void
  masterWarehouseId?: number
}

export interface IMainMenuDialogProps {
  open: boolean
  onClose: () => void
  setSelectedMenu: React.Dispatch<React.SetStateAction<'scan' | 'manual' | null>>
}

export interface IScanDialogProps {
  open: boolean
  onClose: () => void
  setSelectedMenu: React.Dispatch<React.SetStateAction<'scan' | 'manual' | null>>
  onAddProduct?: (_val: IResAddProductInventories) => void
  inventoryAdjustmentId: string
  masterWarehouseId?: number
}

export interface IManualFormDialogProps {
  open: boolean
  onClose: () => void
  inventory: any
  setInventory: React.Dispatch<any>
  setSelectedMenu: React.Dispatch<React.SetStateAction<'scan' | 'manual' | null>>
  onSuccessSubmit: () => void
}

export type IResInventories = {
  data: {
    data: {
      productInventoryId: string
      productId: number
      type: string
      productionDate: string
      expiredDate: string
      qtyUnit: string
      productionCode: string
      productionUniqueCode: string
      productName: string
      productCode: string
      masterProductName: string
      unitOfMeasure: string
      qty: number
      batch: number
      productConversionId: string
      location: string
      warehouseTypeLocation: string
      isRegistered: boolean
      isHasExpiredDate: boolean
      qtyRequest: number
      qtyPicked: number
      qtyAvailable: number
      warehouseTypeId: number
    }
  }
}
