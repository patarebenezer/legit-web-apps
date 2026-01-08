export interface IPropsListUom {
  limit: number
  pageIndex: number
  value?: string
  name?: string
  isBaseUOM?: string
  orderBy?: string
  sortBy?: string
}

export type IParamsExportData = {
  isBaseUOM?: boolean | null
  name?: string | null
  value?: string | null
}

export type IListUom = {
  unitOfMeasureId: string
  unitOfMeasureName: string
  unitOfMeasureValue: string
  isBaseUOM: boolean
}

export type IApiResponse = {
  data: Array<IListUom>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsAddUom {
  unitOfMeasureName: string
  unitOfMeasureValue: string
  isBaseUOM: boolean
}

export type IData = {
  unitOfMeasureId: string
  unitOfMeasureName: string
  unitOfMeasureValue: string
  isBaseUOM: boolean
}

export type IPropsUpdateUom = {
  unitOfMeasureName: string
  unitOfMeasureValue: string
  isBaseUOM: boolean
}

export type IAPIResponseDetail = {
  data: {
    data: {
      unitOfMeasureId: string
      unitOfMeasureName: string
      unitOfMeasureValue: string
      isBaseUOM: false
    }
  }
}

export type FileProp = {
  name: string
  type: string
  size: number
}
