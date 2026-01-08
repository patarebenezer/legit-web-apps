export interface IPropRequestListOutlet {
  search: string
  pageSize: number
  pageIndex: number
  isActive?: boolean
}

export interface IPropRequestListPrinterKitchenDisplay {
  search: string
  pageSize: number
  pageIndex: number
}

export interface IPropRequestAddPrinter {
  outletId: number
  printerId: number
  sharedName: string
  printerTypeId: number
  printerModeId: number
  printerConnectionId: number
  isAutoCut: boolean
  printerPort: number
  charPerLine: number
}

export interface IPropListPrinterKitchenDisplay {
  deviceDetailId: string
  outletId: number
  outletName: string
  printerId: number
  printerName: string
  sharedName: string
  printerTypeId: number
  printerTypeName: string
  printerModeId: number
  printerModeName: string
  printerConnectionId: number
  printerConnectionName: string
  isAutoCut: boolean
  printerPort: number
  charPerLine: number
}

export type IApiResponse = {
  data: Array<IPropListPrinterKitchenDisplay>
  meta: {
    totalRowCount: number
  }
  totalData: number
  pageSize: number
  pageIndex: number
}

export interface IResponseDetail {
  deviceDetailId: string
  outletId: number
  printerId: number
  sharedName: string
  printerTypeId: number
  printerModeId: number
  printerConnectionId: number
  isAutoCut: boolean
  printerPort: number
  charPerLine: number
  createdBy: null | string
  createdDatetime: null | string
  updatedBy: null | string
  updatedDatetime: null | string
}
