import { IAddPromotionModalFormValues } from 'src/components/AddPromotionDataModal/types'

export type IPropsGetListActualSales = {
  branchName?: string
  itemName?: string
  brandId?: string
  period: string
}

export type Type5brand = {
  brandName: string
  percentage: number
  topMenu: Array<{
    itemName: string
    percentage: number
  }>
}

export type IApiResTopBrand = {
  data: {
    topFive: Type5brand[]
    others: any[]
  }
}

export type IPropsGetListActualRawMaterialSales = {
  branchName?: string
  itemName?: string
  brandId?: string
  period: string
}

export type IApiResAllBrandFilter = {
  data: Array<string>
}

export type IListFcResultByBracnh = {
  itemCode: string
  itemName: string
  branch: Array<{
    branchName: string
    adjustForecast: number
  }>
}

export interface IBranchTabList {
  branchName: string
  adjustForecast: number
  percentage: number
}

export type IApiResponseFcResultByBranch = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListFcResultByBracnh[]
  branch: IBranchTabList[]
}

export type ITypeListDropdownFcId = {
  id: string
  forecastCode: string
  forecastDate: string
  status: string
  countedAnalyst: number
  percentage: number
  analyzeId: string
}

export type IApiResDropdownFcId = {
  data: ITypeListDropdownFcId[]
}

export type IApiResponseProcessPercentage = {
  percentage: number
}

export type IPropsListDataAnalyze = {
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string
  sortBy?: string
}

export type IPropsGeneratedForecast = {
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string
  sortBy?: string
}

export type IPropsForecastResult = {
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string
  sortBy?: string
  startWeekDate?: string
  endWeekDate?: string
  id: string
  brandList: Array<string>
}

export type TFilterProps = {
  limit?: number
  orderBy?: string
  pageIndex?: number
  search?: string
  sortBy?: string
  id: string
  brandList: string[]
  startWeekDate?: string
  endWeekDate?: string
}

export type IPropsWithdrawAuthorize = {
  id: string
  status: string
}

export type IPropSaveResult = {
  id: string
  status?: string
  adjustments: Array<{
    task_id: string
    adjusted_menu: string
    adjust_percentage: string
  }>
}

export type TypeListGenerateFc = {
  id: string
  forecastCode: string
  forecastDate: string
  status: string
  countedAnalyst: number
  percentage: number
}

export type IApiResponseListGenerateFc = {
  data: TypeListGenerateFc[]
}

export type IListAnalyze = {
  analyzeId: string
  analyzeCode: string
  analyzeStatus: string
  analyzeStatusDate: string
  forecastCode: string
}

export type IApiResponseListAnalyze = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: IListAnalyze[]
}

export interface IProductListGRFC {
  taskId: string
  itemCode: string
  itemName: string
  brandName: string
  totalForecast: number
  adjustForecast: number
  percentage: number
}

export type TypeFilterMoal = {
  label: string
  value: boolean
}

export interface IFormGRFC {
  productList: IProductListGRFC[]
  filterModal: TypeFilterMoal[]
}

export type TypeListResultFc = {
  taskId: string
  itemCode: string
  itemName: string
  brandName: string
  totalForecast: number
  adjustForecast: number
}

export type IApiResponseFcResult = {
  total: number
  pageIndex: number
  numberOfPages: number
  grandForecast: number
  data: TypeListResultFc[]
}

export type IApiResponseDetailFc = {
  data: {
    id: string
    forecastCode: string
    period: string
    forecastDate: string
    status: string
    taskStatus: string
    promotionJson: string
    countedAnalyst: number
    percentage: number
  }
}

export type IApiGetListActualSalesResponse = {
  data: Array<{
    index: number
    name: string
    value: number
  }>
}

export type IApiGetListActualRawMaterialSalesResponse = {
  data: Array<{
    index: number
    name: string
    value: number
  }>
}

export type IListActualSales = IApiGetListActualSalesResponse['data'][number]

export type IHomePageChartFilterFormValues = {
  forecastPeriode: {
    label: string
    value: string
  } | null
  brand: {
    label: string
    value: string
  } | null
  branch: string | null
  item: string | null
}

export type IPropsGetListGeneratedForecast = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  search?: string
}

export type IApiGetListGeneratedForecastResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<{
    id: string
    forecastCode: string
    forecastDate: string
    status: string
    countedAnalyst: number
    percentage: number
    analyzeId: string
  }>
}

export type IListGeneratedForecast = IApiGetListGeneratedForecastResponse['data'][number]

export type IPropsGetListAnalyzedForecast = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: string
  search?: string
}

export type IApiGetListAnalyzedForecastResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<{
    analyzeId: string
    analyzeCode: string
    analyzeStatus: string
    analyzeStatusDate: string
    forecastCode: string
  }>
}

export type IListAnalyzedForecast = IApiGetListAnalyzedForecastResponse['data'][number]

export type IForecastPeriodOption = {
  label: string
  value: string
  startPeriod: string
  endPeriod: string
}

export type IGenerateForecastPageFormValues = {
  forecast_date: IForecastPeriodOption | null
  promotion_json: {
    data: IAddPromotionModalFormValues[]
  }
}

export type IApiGetListPromotionTypeResponse = {
  data: string[]
}

export type IListPromotionType = IApiGetListPromotionTypeResponse['data'][number]

export type IApiGetListMenuResponse = {
  data: string[]
}

export type IListMenu = IApiGetListMenuResponse['data'][number]

export type IApiGetListOutletResponse = {
  data: string[]
}

export type IListOutlet = IApiGetListOutletResponse['data'][number]

export type IPropsGenerateForecast = {
  id?: string
  period: string
  promotionJson: string
}

export type IApiGenerateForecastResponse = {
  id: string
  forecastCode: string
}

export type IPropsGetPromotion = {
  startPeriod: string
  endPeriod: string
}

export type IApiGetPromotionResponse = {
  data: Array<{
    promo_start_date: string
    promo_end_date: string
    promo_type: string
    promo_name: string
    promo_target_menuname: string
    promo_target_outlet_name: string
    editable: boolean
  }>
}

export type IApiUploadPromotionFileResponse = {
  data: Array<{
    promo_start_date: string
    promo_end_date: string
    promo_type: string
    promo_name: string
    promo_target_menuname: string
    promo_target_outlet_name: string
    editable: boolean
  }>
}

export type IListPromotion = IApiGetPromotionResponse['data'][number]

export type IListRole = {
  id: string
  name: string
}

export type IPropsGetListDataAllAnalyzeById = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: 'asc' | 'desc'
  id: string
  search?: string
  week?: number
  outlet?: string
}

export type IApiGetListDataAllAnalyzeByIdResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<{
    unitOfMeasure: string
    itemCode: string
    itemName: string
    outlet: Array<{
      outletCode: string
      outletName: string
      qty: number
    }>
  }>
  forecastCode: string
  analyzeCode: string
  status: string
  statusDate: string
  forecastDate: string
  outlet: Array<{
    outletCode: string
    outletName: string
  }>
}

export type IPropsAdjustAnalyzeQuantity = {
  id: string
  data: Array<{
    itemCode: string
    outletCode: string
    unitOfMeasure: string
    value: number
  }>
}

export type IPropsGetListGrandTotalAnalyzeById = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: 'asc' | 'desc'
  id: string
  search?: string
  week?: number
  outlet?: string
}

export type IApiGetListGrandTotalAnalyzeByIdResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<{
    code: string
    name: string
    unitOfMeasure: string
    qty: number
  }>
  forecastCode: string
  analyzeCode: string
  status: string
  statusDate: string
  forecastDate: string
  outlet: Array<{
    outletCode: string
    outletName: string
  }>
}

export type IListGrandTotal = IApiGetListGrandTotalAnalyzeByIdResponse['data'][number]

export type IPropsChangeAnalyzeStatus = {
  id: string
  status: 'ANALYZED' | 'WITHDRAW'
}

export type IPropsExportListAllAnalyzeById = {
  id: string
  outlet?: string
  week?: number | null
}

export type IPropsExportListGrandTotalAnalyzeById = {
  id: string
  outlet?: string
  week?: number | null
}

export type IPropsGetListForecastResult = {
  startWeekDate: string
  endWeekDate: string
  branchId?: string
  menuName?: string
}

export type IPropsGetListRawMaterialForecastResult = {
  startWeekDate: string
  endWeekDate: string
  branchId?: string
  menuName?: string
}

export type IApiGetMenuForecastResultResponse = {
  data: Array<{
    index: number
    week: string
    forecastQty: number
    adjustedQty: number
  }>
}

export type IApiGetRawMaterialForecastResultResponse = {
  data: Array<{
    index: number
    week: string
    forecastQty: number
    adjustedQty: number
  }>
}

export type IPropsGetListBrand = {
  limit: number
  pageIndex: number
  orderBy: string
  sortBy: 'asc' | 'desc'
  brandCode?: string
  brandName?: string
  search?: string
}

export type IApiGetListBrandResponse = {
  total: number
  pageIndex: number
  numberOfPages: number
  data: Array<{
    brandId: string
    brandCode: string
    brandName: string
  }>
}

export type IListBrand = IApiGetListBrandResponse['data'][number]

export type IApiSaveAnalyzeAdjustmentResponse = {
  analyzeId: string
  analyzeCode: string
}

export type IPropsAdjustGrandTotal = {
  analyzeId: string
  data: Array<{
    itemCode: string
    unitOfMeasure: string
    qty: number
  }>
}

export type IApiAdjustGrandTotalResponse = {
  data: Array<{
    unitOfMeasure: string
    before: number
    itemCode: string
    after: number
    ratio: number
  }>
  payload: Array<{
    branch_code: string
    item_code: string
    analyze_id: string
    adjust_percentage: number
  }>
}

export type IPropsDownloadPromotion = {
  forecastCode?: string
  forecast_period: string
  model_name: string
  forecast_date: string
  promotion_json: {
    data: Array<{
      promo_start_date: string
      promo_end_date: string
      promo_type: string
      promo_name: string
      promo_details: string
      promo_target_menuname: string
      promo_target_outlet_name: string
      editable: boolean
    }>
  }
}
