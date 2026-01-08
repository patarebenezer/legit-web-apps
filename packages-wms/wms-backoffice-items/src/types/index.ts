export type IProductListItem = {
  productId: number
  masterProductId: number
  productName: string
  productType: string
  unitOfMeasureId: string
  unitOfMeasureName: string
  unitOfMeasureValue: string
  uOMLevel: number
  isPurchasedUOM: boolean
  isTransferUOM: boolean
  conversionValue: number
  isActive: boolean
  uOMLevel1Name: string
}

export type IProductData = {
  masterProductId: number
  masterProductCode: string
  productName: string
  shelfLifeAfterOpen: string
  productCode: string
  masterProductCodeId: string
  baseUnitOfMeasureId: string
  source: string
  isActive: boolean
  pOToleranceOver: number
  taxable: boolean
  isDailyCycleCount: boolean
  recipeUOMId: string
  reportUOMId: string
  shelfLife: number
  isHasExpiredDate: string
  isMenu: boolean
  externalId: number
  productList: IProductListItem[]
}

export interface IOptionsTypeProductCode {
  masterProductCodeId: string
  code: string
  description: string
}

export interface IFormInput {
  itemCode: string
  product: IOptionsTypeProductCode
  uom: IOptionsTypeUOM
  source: IOptionTypeSource
  poToleranceOver: string
  description: string
  isConversion: boolean
  isDailyCycleCount: boolean
  isActive: IOptionTypeMaterialStatus
  isHasExpiredDate: string
  shelfLife: string
  isMenu: boolean
  taxable: boolean
  externalId: string
}

export interface IStep1Data {
  itemCode: string
  description: string
  poToleranceOver: number
  product: {
    masterProductCodeId: string
    code: string
    description: string
  }
  uom: {
    unitOfMeasureId: string
    unitOfMeasureName: string
    unitOfMeasureValue: string
    isBaseUOM: boolean
  }
  source: {
    id: string
    value: string
  }
  isActive: {
    id: string
    value: boolean
  }
  isDailyCycleCount: boolean
  isConversion: boolean
  menu: string
  shelfLife: string
  isHasExpiredDate: string
  taxable: boolean
  externalId: string
}

export interface ProductLevelOne {
  uOMConversionId: string
  conversionValue: number
  isActive: boolean
}

export interface IProductTempSubmitStep2 {
  masterProductTempId: string
  productLevelOneList: ProductLevelOne[]
}

export interface IPayloadTempSubmitUpdateStep1 {
  masterProductId: string
  payload: IProductTempSubmitStep1
}

export type IProductTempSubmitStep1 = {
  masterProductTempId: string
  masterProductCodeId: string
  productName: string
  productCode: string
  baseUnitOfMeasureId: string
  source: string
  isActive: boolean
  pOToleranceOver: number
  taxable: boolean
  isDailyCycleCount: boolean
  shelfLife: string
  isHasExpiredDate: string
  isMenu: boolean
  externalId: string
}

export type ProductLevelTwo = {
  uOMConversionId: string
  conversionValue: number
  unitOfMeasureId: string
  isActive: boolean
}

export type IProductTempSubmitStep3 = {
  masterProductTempId: string
  productLevelTwoList: ProductLevelTwo[]
}

export type IOptionsTypeUOM = {
  unitOfMeasureId: string
  unitOfMeasureName: string
  unitOfMeasureValue: string
  isBaseUOM: boolean
}

export interface IOptionTypeSource {
  id: string
  value: string
}

export interface IOptionTypeMaterialStatus {
  id: string
  value: boolean
}

export type IPropsStep2 = {
  uomConversion: IOptionsTypeUOM
  conversion: string | null
  isConversion: boolean
  isActive: boolean
  isDeletable: boolean
}

export interface IPropsListItems {
  productName: string | null
  itemCode: string | null
  productCode: string | null
  baseUnitOfMeasureValue: string | null
  source: string | null
  isActive: boolean | null
  pOToleranceOver: number | null
  taxable: string | null
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  sortBy?: string | null
}

export type IListItems = {
  masterProductId: number
  productName: string
  itemCode: string
  masterProductCodeId: string
  productCode: string
  baseUnitOfMeasureId: string
  baseUnitOfMeasureValue: string
  source: string
  isActive: boolean
  pOToleranceOver: number
  taxable: boolean
}

export type IApiResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<IListItems>
}

export type IPropsAddItems = {
  masterProductCodeId: string | null
  description: string | null
  unitOfMeasureId: string | null
  source: string | null
  isActive: boolean
  pOToleranceOver: number
  taxable: boolean
  baseUOMConversion: boolean
  isDailyCycleCount: boolean
}

export type IPropsAddUomConversionLv1 = {
  masterProductId: string
  uOMConversionList: [IPropsListUomConversionLv1]
}

export type IPropsListUomConversionLv1 = {
  uOMConversionId: string | null
  conversionValue: number
}

export type IPropsAddUomConversionLv2 = {
  masterProductId: string
  uOMConversionList: [IPropsListUomConversionLv2]
}

export type IPropsListUomConversionLv2 = {
  uOMConversionId: string | null
  conversionValue: number
}

export interface IOptionsTypeUOMLv1 {
  productId: string
  masterProductId: string
  productName: string
  productType: string
  unitOfMeasureId: string
  unitOfMeasureName: string
  uOMLevel: string
  isPurchasedUOM: string
  conversionValue: string
  uomConversionName: string
  uOMLevel1Name: string | null
  isTransferUOM: boolean
}

export interface IFormInputUOM {
  listUOMLv1: IPropsListUOM[]
}

export interface IFormInputUOMStep3 {
  listUOMLv2: IPropsListUOM[]
}

export type IPropsListUOM = {
  uomConversion: IOptionsTypeUOM
  uom: IOptionsTypeUOM
  conversion: string
  isConversion: boolean
  isActive: boolean
  isDeletable: boolean
  isActivable: boolean
}

export type IPropsListUOMResponseLv1 = {
  productTempId: string
  uOMLevel: number
  uOMConversionId: string
  uOMConversionValue: string
  conversionValue: number
  unitOfMeasureId: string
  unitOfMeasureValue: string
  isActive: boolean
  isDeletable: boolean
  isConversion: boolean
}

export type IPropsListUOMResponseLv2 = {
  productTempId: string
  uOMLevel: number
  uOMConversionId: string
  uOMConversionValue: string
  conversionValue: number
  unitOfMeasureId: string
  unitOfMeasureValue: string
  isActive: boolean
  isDeletable: boolean
  isConversion: boolean
  isActivable: boolean
}

export type IPropsAddItemsBundle = {
  isMenu: boolean
  externalId: string
  itemCode: string | null
  masterProductCodeId: string | null
  description: string | null
  unitOfMeasureId: string | null
  source: string | null
  isActive: boolean
  pOToleranceOver: number
  taxable: boolean
  isDailyCycleCount: boolean | null
  recipeUOMId: string
  reportUOMId: string
  shelfLife: string | null
  isHasExpiredDate: string | null
  uOMConversionList: IPropsConversion[] | []
}

export type IPropsEditItemsBundle = {
  masterProductId: string | null
  productName: string | null
  shelfLifeAfterOpen: string | null
  productCode: string | null
  masterProductCodeId: string | null
  baseUnitOfMeasureId: string | null
  source: string | null
  isActive: boolean
  pOToleranceOver: number
  taxable: boolean
  isDailyCycleCount: boolean | null
  recipeUOMId: string | null
  reportUOMId: string | null
  shelfLife: string | null
  isHasExpiredDate: string | null
  productList: IPropsProductList[] | []
}

export type IPropsConversion = {
  productId: string | null
  uOMLevel: string
  unitOfMeasureId: string
  conversionValue: string
  uOMLevel1Name: string
  isActive: boolean
  isPurchasedUOM: boolean
  baseUOMConversion: boolean
  isTransferUOM: boolean
}

export type IPropsProductList = {
  productId: string
  masterProductId: string
  productName: string
  productType: string
  unitOfMeasureId: string
  unitOfMeasureName: string
  uOMLevel: string
  isPurchasedUOM: boolean
  conversionValue: string
  isActive: boolean
}

export type IFormInputUOMFunction = {
  listUOMFunction: IPropsListUOMFunction
}

export type IPropsListUOMFunction = {
  recipe_uom: any
  report_uom: any
  purchase_uom: any
}

export type IPropsUpdateItems = {
  masterProductCodeId: string | null
  description: string | null
  unitOfMeasureId: string | null
  source: string | null
  isActive: boolean
  pOToleranceOver: number
  taxable: boolean
  baseUOMConversion: boolean
  isDailyCycleCount: boolean | null
}

export type FileProp = {
  name: string
  type: string
  size: number
}

export interface IFormInputUOMLv1 {
  listUOMLv1: IPropsListUOMLv1[]
}

export type IPropsListUOMLv1 = {
  uomConversion: IOptionsTypeUOM
  conversion: string | null
  uom: string | null
  isConversion: boolean
  isActive: boolean
  disabled: boolean
}

export interface IFormInputUOMLv2 {
  listUOMLv2: IPropsListUOMLv2[]
}

export type IPropsListUOMLv2 = {
  uomConversion: IOptionsTypeUOM
  conversion: string | null
  uom: IOptionsTypeUOMLv1
  isActive: boolean
  disabled: boolean
}

export type RecipeUOM = {
  unitOfMeasureId: string
  unitOfMeasureName: string
  unitOfMeasureValue: string
  isBaseUOM: boolean
}

export type ReportUOM = {
  unitOfMeasureId: string
  unitOfMeasureName: string
  unitOfMeasureValue: string
  isBaseUOM: boolean
}

export type ProductLevel = {
  productTempId: string
  uOMLevel: number
  uOMConversionId: string
  uOMConversionName: string
  uOMConversionValue: string
  conversionValue: number
  unitOfMeasureId: string
  unitOfMeasureName: string
  unitOfMeasureValue: string
  isActive: boolean
  isDeletable: boolean
  isConversion: boolean
}

export type PurchasedUOM = {
  unitOfMeasureId: string
  unitOfMeasureName: string
  unitOfMeasureValue: string
  uOMLevel: number
  isPurchasedUOM: boolean
}

export type TransferUOM = {
  unitOfMeasureId: string
  unitOfMeasureName: string
  unitOfMeasureValue: string
  uOMLevel: number
  isTransferUOM: boolean
}

export type MasterProduct = {
  masterProductTempId: string
  masterProductId: number
  masterProductCodeId: string
  masterProductCode: string
  productName: string
  productCode: string
  baseUnitOfMeasureId: string
  baseUnitOfMeasureValue: string
  source: string
  isActive: boolean
  pOToleranceOver: number
  taxable: boolean
  isDailyCycleCount: boolean
  shelfLife: number
  isHasExpiredDate: boolean
  isMenu: boolean
  externalId: number
  recipeUOM: RecipeUOM
  recipeUOMId: string
  recipeUOMName: string
  reportUOM: ReportUOM
  reportUOMId: string
  reportUOMName: string
  productLevelOneList: ProductLevel[]
  productLevelTwoList: ProductLevel[]
  purchasedUOMList: PurchasedUOM[]
  transferUOMList: TransferUOM[]
}

export type IFormInputStep4 = {
  recipeUOMId: string
  reportUOMId: string
  recipeUOM: RecipeUOM
  reportUOM: ReportUOM
  purchasedUOMList: PurchasedUOM[]
  transferUOMList: TransferUOM[]
}

export interface IProductTempSubmitStep4 {
  masterProductTempId: string
  payload: IFormInputStep4
}

export interface IProductTempSubmit {
  masterProductTempId: string
}
