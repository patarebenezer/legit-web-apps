export interface IPropsQueryParams {
  limit: number
  pageIndex: number
  orderBy?: string
  sortBy?: string
  code?: string
  name?: string
  productCode?: string
  unitCost?: string
  unitOfMeasure?: string
}

export interface IFormInput {
  code: string
  name: string
  productCode: ProductCode
  unitOfMeasureId: UnitOfMeasureId
  unitCost: number
}
export interface IEditFormInput {
  code?: string
  name: string
  productCode?: string
  unitOfMeasureId?: string
  unitCost?: number
}

interface UnitOfMeasureId {
  unitOfMeasureId: string
  unitOfMeasureName: string
  unitOfMeasureValue: string
  isBaseUOM: boolean
}

interface ProductCode {
  masterProductCodeId: string
  code: string
  description: string
}

interface ProductCode {
  masterProductCodeId: string
  code: string
  description: string
}

export type IPayloadAddNonInventoryItem = {
  code: string
  name: string
  unitOfMeasureId: string
  productCode: string
  unitCost?: number
}

export type IPayloadEditNonInventoryItem = {
  code?: string
  name: string
  unitOfMeasureId?: string
  productCode?: string
  unitCost?: number
}

export interface IApiResponseDetail {
  nonInventoryProductId: string
  code: string
  name: string
  unitOfMeasure: UnitOfMeasure
  productCode: string
  unitCost: number
}

interface UnitOfMeasure {
  id: string
  name: string
}

export interface IApiResponseList {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListNonInventoryItem[]
}

export interface IListNonInventoryItem {
  nonInventoryProductId: string
  code: string
  name: string
  unitOfMeasure: UnitOfMeasure
  productCode: string
  unitCost: number
}

interface UnitOfMeasure {
  id: string
  name: string
}
interface UnitOfMeasure {
  id: string
  name: string
}

export interface IProductCodeOption {
  masterProductCodeId: string
  code: string
  description: string
}

export interface IMeasureOption {
  unitOfMeasureId: string
  unitOfMeasureName: string
  unitOfMeasureValue: string
  isBaseUOM: boolean
}

export type IParamsExportData = {
  code?: string | null
  name?: string | null
  productCode?: string | null
  uom?: string | null
}

export type FileProp = {
  name: string
  type: string
  size: number
}
