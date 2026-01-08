import { IResAddProductInventories } from 'src/types'

export interface ModalScanProps {
  open: boolean
  onClose: () => void
  onAddProduct?: (_val: IResAddProductInventories) => void
  selectedRow: any
  masterWarehouseId?: number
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
    }
  }
}
