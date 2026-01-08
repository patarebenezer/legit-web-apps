import * as utils from '@backoffice/utils'
import type {
  IApiGetListActualSalesResponse,
  IApiGetListGeneratedForecastResponse,
  IApiGetListMenuResponse,
  IApiGetListOutletResponse,
  IApiGetListPromotionTypeResponse,
  IApiGetPromotionResponse,
  IPropsGenerateForecast,
  IPropsGetListActualSales,
  IPropsGetListAnalyzedForecast,
  IPropsGetListGeneratedForecast,
  IPropsGetPromotion,
  IPropsGeneratedForecast,
  IPropsForecastResult,
  IPropsWithdrawAuthorize,
  IPropSaveResult,
  IApiGenerateForecastResponse,
  IPropsListDataAnalyze,
  IPropsGetListDataAllAnalyzeById,
  IApiGetListDataAllAnalyzeByIdResponse,
  IPropsAdjustAnalyzeQuantity,
  IPropsGetListGrandTotalAnalyzeById,
  IApiGetListGrandTotalAnalyzeByIdResponse,
  IPropsChangeAnalyzeStatus,
  IPropsExportListAllAnalyzeById,
  IPropsExportListGrandTotalAnalyzeById,
  IPropsGetListActualRawMaterialSales,
  IApiGetListActualRawMaterialSalesResponse,
  IPropsGetListForecastResult,
  IApiGetMenuForecastResultResponse,
  IPropsGetListBrand,
  IApiGetListBrandResponse,
  TFilterProps,
  IPropsGetListRawMaterialForecastResult,
  IApiGetRawMaterialForecastResultResponse,
  IApiSaveAnalyzeAdjustmentResponse,
  IPropsAdjustGrandTotal,
  IApiAdjustGrandTotalResponse,
  IPropsDownloadPromotion
} from 'src/types'

const BASE_URL_API = '/api/supply-chain/v1/demand-planner'

export const demandPlannerOnRequestGetListActualSales = async (params: IPropsGetListActualSales) => {
  return await utils.HttpClient.get<IApiGetListActualSalesResponse>(
    '/api/supply-chain/v1/inventory/demand-planner/actual-sales-menu',
    {
      params: {
        period: params.period,
        ...(params.branchName ? { branchName: params.branchName } : {}),
        ...(params.itemName ? { itemName: params.itemName } : {}),
        ...(params.brandId ? { brandId: params.brandId } : {})
      }
    }
  )
}

export const demandPlannerOnRequestGetListActualRawMaterialSales = async (
  params: IPropsGetListActualRawMaterialSales
) => {
  return await utils.HttpClient.get<IApiGetListActualRawMaterialSalesResponse>(
    '/api/supply-chain/v1/inventory/demand-planner/actual-sales-raw-material',
    {
      params: {
        period: params.period,
        ...(params.branchName ? { branchName: params.branchName } : {}),
        ...(params.itemName ? { itemName: params.itemName } : {}),
        ...(params.brandId ? { brandId: params.brandId } : {})
      }
    }
  )
}

export const demandPlannerOnRequestGetListGeneratedForecast = async (params: IPropsGetListGeneratedForecast) => {
  return await utils.HttpClient.get<IApiGetListGeneratedForecastResponse>(
    '/api/supply-chain/v1/demand-planner/generate-forecast',
    {
      params: {
        limit: params.limit,
        pageIndex: params.pageIndex,
        orderBy: params.orderBy,
        sortBy: params.sortBy,
        ...(params.search ? { search: params.search } : {})
      }
    }
  )
}

export const demandPlannerOnRequestGetListAnalyzedForecast = async (params: IPropsGetListAnalyzedForecast) => {
  return await utils.HttpClient.get(`${BASE_URL_API}/analyze`, {
    params: {
      pageIndex: params.pageIndex,
      ...(params?.limit ? { limit: params.limit } : {}),
      ...(params?.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params?.search ? { search: params.search } : {}),
      ...(params?.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const demandPlannerOnRequestGetListPromotionType = async () => {
  return await utils.HttpClient.get<IApiGetListPromotionTypeResponse>(
    '/api/supply-chain/v1/demand-planner/promotion-type'
  )
}

export const demandPlannerOnRequestGetListMenu = async () => {
  return await utils.HttpClient.get<IApiGetListMenuResponse>('/api/supply-chain/v1/demand-planner/master-data/menus')
}

export const demandPlannerOnRequestGetListOutlet = async () => {
  return await utils.HttpClient.get<IApiGetListOutletResponse>(
    '/api/supply-chain/v1/demand-planner/master-data/outlets'
  )
}

export const demandPlannerOnRequestGenerateForecast = async (params: IPropsGenerateForecast) => {
  return await utils.HttpClient.post<IApiGenerateForecastResponse>(
    '/api/supply-chain/v1/demand-planner/generate-forecast',
    params
  )
}

export const demandPlannerOnRequestGenerateForecastDraft = async (params: IPropsGenerateForecast) => {
  return await utils.HttpClient.post<IApiGenerateForecastResponse>(
    '/api/supply-chain/v1/demand-planner/generate-forecast/draft',
    params
  )
}

export const demandPlannerOnRequestGetPromotion = async (params: IPropsGetPromotion) => {
  return await utils.HttpClient.get<IApiGetPromotionResponse>('/api/supply-chain/v1/demand-planner/promotion', {
    params
  })
}

export const getListGenerateForecast = async (params: IPropsGeneratedForecast) => {
  return await utils.HttpClient.get(`${BASE_URL_API}/generate-forecast`, {
    params: {
      ...(params?.limit ? { limit: params.limit } : {}),
      ...(params?.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params?.pageIndex ? { pageIndex: params.pageIndex } : {}),
      ...(params?.search ? { search: params.search } : {}),
      ...(params?.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const getListDataAnalyzeScp = async (params: IPropsListDataAnalyze) => {
  return await utils.HttpClient.get(`${BASE_URL_API}/analyze/approval`, {
    params: {
      pageIndex: params.pageIndex,
      ...(params?.limit ? { limit: params.limit } : {}),
      ...(params?.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params?.search ? { search: params.search } : {}),
      ...(params?.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const getListForecastResult = async (params: IPropsForecastResult) => {
  return await utils.HttpClient.get(`${BASE_URL_API}/generate-forecast/forecast-result/${params.id}`, {
    params: {
      pageIndex: params.pageIndex,
      ...(params?.limit ? { limit: params.limit } : {}),
      ...(params?.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params?.search ? { search: params.search } : {}),
      ...(params?.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params?.startWeekDate ? { startWeekDate: params.startWeekDate } : {}),
      ...(params?.endWeekDate ? { endWeekDate: params.endWeekDate } : {}),
      ...(params?.brandList?.length > 0 ? { brandList: JSON.stringify(params.brandList) } : {})
    }
  })
}

export const getListForecastResultByBranch = async (params: IPropsForecastResult) => {
  return await utils.HttpClient.get(`${BASE_URL_API}/generate-forecast/forecast-result-by-branch/${params.id}`, {
    params: {
      pageIndex: params.pageIndex,
      ...(params?.limit ? { limit: params.limit } : {}),
      ...(params?.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params?.search ? { search: params.search } : {}),
      ...(params?.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params?.brandList?.length > 0 ? { brandList: JSON.stringify(params.brandList) } : {}),
      ...(params?.startWeekDate ? { startWeekDate: params.startWeekDate } : {}),
      ...(params?.endWeekDate ? { endWeekDate: params.endWeekDate } : {})
    }
  })
}

export const getDownloadForecastResult = async (params: TFilterProps) => {
  return await utils.HttpClient.get(`${BASE_URL_API}/generate-forecast/download/forecast-result/${params.id}`, {
    params: {
      pageIndex: params.pageIndex,
      ...(params?.limit ? { limit: params.limit } : {}),
      ...(params?.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params?.search ? { search: params.search } : {}),
      ...(params?.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params?.brandList?.length > 0 ? { brandList: JSON.stringify(params.brandList) } : {}),
      ...(params?.startWeekDate ? { startWeekDate: params.startWeekDate } : {}),
      ...(params?.endWeekDate ? { endWeekDate: params.endWeekDate } : {})
    },
    responseType: 'blob'
  })
}

export const getDownloadPromotion = async (params: IPropsDownloadPromotion) => {
  const { forecastCode, ...rest } = params

  return await utils.HttpClient.post(`${BASE_URL_API}/promotion/download`, rest, {
    params: {
      ...(forecastCode ? { forecastCode } : {})
    },
    responseType: 'blob'
  })
}

export const getDetailGeneratedForecast = async (id: string) => {
  return await utils.HttpClient.get(`${BASE_URL_API}/generate-forecast/${id}`)
}

export const getAllBrandFcResult = async (id: string) => {
  return await utils.HttpClient.get(`${BASE_URL_API}/generate-forecast/all-brand-in-forecast-result/${id}`)
}

export const getAllBranchFcResult = async (id: string) => {
  return await utils.HttpClient.get(`${BASE_URL_API}/generate-forecast/all-branch-in-forecast-result/${id}`)
}

export const getPercentageProcess = async (id: string) => {
  return await utils.HttpClient.get(`${BASE_URL_API}/generate-forecast/percentage-forecast-process/${id}`)
}

export const postAuthorizeOrWithdraw = async (params: IPropsWithdrawAuthorize) => {
  return await utils.HttpClient.post(`${BASE_URL_API}/generate-forecast/authorize`, params)
}

export const postSaveResult = async (params: IPropSaveResult) => {
  return await utils.HttpClient.post(`${BASE_URL_API}/generate-forecast/save-result`, params)
}

export const postAnalyzeFc = async (id: string) => {
  return await utils.HttpClient.post(`${BASE_URL_API}/analyze/${id}`)
}

export const getForecastIdDropdown = async (search: string) => {
  return await utils.HttpClient.get(`${BASE_URL_API}/generate-forecast/get-by-params`, {
    params: {
      ...(search ? { search: search } : {})
    }
  })
}

export const getTopFiveBrand = async (id: string) => {
  return await utils.HttpClient.get(`${BASE_URL_API}/generate-forecast/top-branch-in-forecast-result/${id}`)
}

export const demandPlannerOnRequestGetListDataAllAnalyzeById = async (params: IPropsGetListDataAllAnalyzeById) => {
  return await utils.HttpClient.get<IApiGetListDataAllAnalyzeByIdResponse>(
    `/api/supply-chain/v1/demand-planner/analyze/${params.id}/all`,
    {
      params: {
        limit: params.limit,
        pageIndex: params.pageIndex,
        orderBy: params.orderBy,
        sortBy: params.sortBy,
        ...(params.search ? { search: params.search } : {}),
        ...(params.week ? { week: params.week } : {}),
        ...(params.outlet ? { outlet: params.outlet } : {})
      }
    }
  )
}

export const demandPlannerOnRequestAdjustAnalyzeQuantity = async (params: IPropsAdjustAnalyzeQuantity) => {
  const { id, ...rest } = params

  return await utils.HttpClient.put(`/api/supply-chain/v1/demand-planner/analyze/${id}/adjust`, rest)
}

export const demandPlannerOnRequestGetListGrandTotalAnalyzeById = async (
  params: IPropsGetListGrandTotalAnalyzeById
) => {
  return await utils.HttpClient.get<IApiGetListGrandTotalAnalyzeByIdResponse>(
    `/api/supply-chain/v1/demand-planner/analyze/${params.id}/total`,
    {
      params: {
        limit: params.limit,
        pageIndex: params.pageIndex,
        orderBy: params.orderBy,
        sortBy: params.sortBy,
        ...(params.search ? { search: params.search } : {}),
        ...(params.week ? { week: params.week } : {}),
        ...(params.outlet ? { outlet: params.outlet } : {})
      }
    }
  )
}

export const demandPlannerOnRequestSaveAnalyzeAdjustment = async (id: string) => {
  return await utils.HttpClient.put<IApiSaveAnalyzeAdjustmentResponse>(
    `/api/supply-chain/v1/demand-planner/analyze/${id}`
  )
}

export const demandPlannerOnRequestChangeAnalyzeStatus = async (params: IPropsChangeAnalyzeStatus) => {
  const { id, status } = params

  return await utils.HttpClient.put(`/api/supply-chain/v1/demand-planner/analyze/approval/${id}/${status}`)
}

export const demandPlannerOnRequestExportListAllAnalyzeById = async (params: IPropsExportListAllAnalyzeById) => {
  return await utils.HttpClient.get<Blob>(`/api/supply-chain/v1/demand-planner/analyze/${params.id}/export`, {
    params: {
      ...(params.week ? { week: params.week } : {})
    },
    responseType: 'blob',
    headers: {
      Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    }
  })
}

export const demandPlannerOnRequestExportListGrandTotalAnalyzeById = async (
  params: IPropsExportListGrandTotalAnalyzeById
) => {
  return await utils.HttpClient.get<Blob>(`/api/supply-chain/v1/demand-planner/analyze/${params.id}/total/export`, {
    params: {
      ...(params.week ? { week: params.week } : {})
    },
    responseType: 'blob',
    headers: {
      Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    }
  })
}

export const demandPlannerOnRequestGetMenuForecastResult = async (params: IPropsGetListForecastResult) => {
  return await utils.HttpClient.get<IApiGetMenuForecastResultResponse>(
    '/api/supply-chain/v1/demand-planner/dashboard/menu',
    {
      params: {
        startWeekDate: params.startWeekDate,
        endWeekDate: params.endWeekDate,
        ...(params.branchId ? { branchId: params.branchId } : {}),
        ...(params.menuName ? { menuName: params.menuName } : {})
      }
    }
  )
}

export const demandPlannerOnRequestGetRawMaterialForecastResult = async (
  params: IPropsGetListRawMaterialForecastResult
) => {
  return await utils.HttpClient.get<IApiGetRawMaterialForecastResultResponse>(
    '/api/supply-chain/v1/demand-planner/dashboard/raw-material',
    {
      params: {
        startWeekDate: params.startWeekDate,
        endWeekDate: params.endWeekDate,
        ...(params.branchId ? { branchId: params.branchId } : {}),
        ...(params.menuName ? { menuName: params.menuName } : {})
      }
    }
  )
}

export const demandPlannerOnRequestGetListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.get<IApiGetListBrandResponse>('/api/supply-chain/v1/backoffice/inventory/brand', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      orderBy: params.orderBy,
      sortBy: params.sortBy,
      ...(params.brandCode ? { brandCode: params.brandCode } : {}),
      ...(params.brandName ? { brandName: params.brandName } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const demandPlannerOnRequestRetryGetAnalyzeDetailById = async (params: { analyzeId: string }) => {
  return await utils.HttpClient.post(`/api/supply-chain/v1/demand-planner/analyze/retry-analyze/${params.analyzeId}`)
}

export const demandPlannerOnRequestAdjustGrandTotal = async (params: IPropsAdjustGrandTotal) => {
  const { analyzeId, ...rest } = params

  return await utils.HttpClient.put<IApiAdjustGrandTotalResponse>(
    `/api/supply-chain/v1/demand-planner/analyze/${analyzeId}/adjust-total`,
    rest
  )
}

export const demandPlannerOnRequestDownloadPromotionTemplateFile = async () => {
  return await utils.HttpClient.get<Blob>('/api/supply-chain/v1/demand-planner/promotion/template', {
    headers: {
      Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    },
    responseType: 'blob'
  })
}

export const demandPlannerOnRequestUploadPromotionFile = async (file: File) => {
  const params = new FormData()
  params.append('file', file)
  return await utils.HttpClient.post<Blob>('/api/supply-chain/v1/demand-planner/promotion/upload', params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}
