import * as utils from '@backoffice/utils'
import {
  IPropsAddWidget,
  IPropsListWidget,
  IProsUpdateWidget,
  IPropsAddWidgetPreferences,
  IPropsAddDetailWidget,
  IProsUpdateWidgetDetail,
  IPropsListProduct,
  IPropsGetListCategory,
  IPropsGetListBrand,
  IPropsListPreferences,
  IPropsListCustomerGroup,
  IPropsUpdateWidgetPreferences,
  IPropsDeleteWidget,
  IPropsDeleteWidgetItem,
  IPropsBundleWidget,
  IPropsDeleteWidgetBundle
} from '../types'

export const widgetOnrequestGetList = async (params: IPropsListWidget) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/widget/inquireListWidget', params)
}

export const widgetOnrequestAdd = async (params: IPropsAddWidget) => {
  try {
    return await utils.HttpClient.post('/api/v1/core/backoffice/widget/addWidget', params)
  } catch (error) {
    console.log('error>widgetOnrequestAdd', error)
  }
}

export const widgetOnrequestListWidgetType = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/widget/inquireWidgetType')
}

export const widgetOnrequestListWidgetScreen = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/widget/screen')
}

export const widgetOnrequestDetailWidgetGroup = async (id: number) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/widget/${id}`)
}

export const widgetOnrequestPreferencesList = async (id: number) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/widget/widgetPreference/${id}`)
}

export const widgetOnrequestPreferencesDetail = async (id: number) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/widget/widgetPreference/${id}/detail`)
}

export const widgetOnrequestUpdateWidget = async (params: IProsUpdateWidget) => {
  return await utils.HttpClient.put('/api/v1/core/backoffice/widget/updateWidget', params)
}

export const widgetOnrequestListWidgetTable = async (id: number) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/widget/widgetDetail/${id}`)
}

export const widgetOnrequestListWidgetPreferences = async (params: IPropsListPreferences) => {
  return await utils.HttpClient.post(`/api/v1/core/backoffice/preference/inquireListPreference`, params)
}

export const widgetOnrequestUpdatePreferences = async (params: IPropsUpdateWidgetPreferences) => {
  try {
    return await utils.HttpClient.put('/api/v1/core/backoffice/widget/widgetPreference', params)
  } catch (error) {
    console.log('error>widgetOnrequestUpdatePreferences', error)
  }
}

export const widgetOnrequestAddPreferences = async (params: IPropsAddWidgetPreferences) => {
  try {
    return await utils.HttpClient.post('/api/v1/core/backoffice/widget/widgetPreference/addWidgetPreference', params)
  } catch (error) {
    console.log('error>widgetOnrequestAddPreferences', error)
  }
}

export const widgetOnrequestAddDetail = async (params: IPropsAddDetailWidget) => {
  try {
    return await utils.HttpClient.post('/api/v1/core/backoffice/widget/widgetDetail/addWidgetDetail', params)
  } catch (error) {
    console.log('error>widgetOnrequestAddDetail', error)
  }
}

export const widgetOnrequestListWidgetTableDetail = async (id: number) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/widget/widgetDetail/${id}/detail`)
}

export const widgetOnrequestUpdateWidgetDetail = async (params: IProsUpdateWidgetDetail) => {
  return await utils.HttpClient.put('/api/v1/core/backoffice/widget/widgetDetail', params)
}

export const widgetOnrequestGetListProduct = async (params: IPropsListProduct) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/product/inquireListProduct', params)
}

export const widgetOnrequestListCategory = async (params: IPropsGetListCategory) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/category/inquireListCategory', params)
}

export const widgetOnrequestListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const imageUploader = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/assets', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.log('error>imageUploader', error)
  }
}

export const widgetOnrequestListMealTime = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/widget/mealTime')
}

export const widgetOnrequestListEvent = async () => {
  return await utils.HttpClient.get('/api/v1/event/backoffice/ticket/event/dropdown')
}

export const coinsOnrequestListCustomerGroup = async (params: IPropsListCustomerGroup) => {
  return await utils.HttpClient.get('/api/v1/backoffice/tag/status?status=active')
}

export const widgetOnrequestGetListGroupCategory = async () => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/category/groupCategory')
}

export const widgetOnrequestGetListHierarkiCategoryGeneral = async (categoryGroups: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/category/categoryGeneral/dropdown', categoryGroups)
}

export const widgetOnrequestGetListMenuCategoryOutlet = async () => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/menuCategoryOutlet/inquireListMenuCategoryOutlet')
}

export const widgetOnrequestGetListReservationBrand = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/brand/dropdown/reservation')
}

export const videoUploader = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/contents', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.log('error>imageUploader', error)
  }
}

export const widgetOnrequestDelete = async (params: IPropsDeleteWidget) => {
  return await utils.HttpClient.delete(`/api/v1/core/backoffice/widget/${params.widgetId}`)
}

export const widgetOnrequestGetDropdownContent = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/content/dropdown')
}

export const widgetOnrequestDeleteItem = async (params: IPropsDeleteWidgetItem) => {
  return await utils.HttpClient.delete(`/api/v1/core/backoffice/widget/widgetDetail/${params.widgetDetailId}`)
}

export const widgetOnrequestGetDropdownView = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/widget/view')
}

export const widgetOnrequestGetDropdownPosition = async (page: string) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/widget/${page}/position`)
}

export const widgetOnrequestGetDropdownTicket = async () => {
  return await utils.HttpClient.get('/api/v1/event/backoffice/ticket/dropdown')
}

export const widgetOnrequestExportList = async (params: any) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/core/export/widget`, {
    params,
    responseType: 'blob'
  })
}

export const widgetBundleListOnrequestGetList = async (params: any, widgetId: number, widgetDetailId: number) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/widget/widgetBundle/${widgetId}/${widgetDetailId}`, {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const widgetBundleOnrequestAdd = async (
  params: IPropsBundleWidget,
  widgetId: number,
  widgetDetailId: number
) => {
  return await utils.HttpClient.post(
    `/api/v1/core/backoffice/widget/widgetBundle/${widgetId}/${widgetDetailId}`,
    params
  )
}

export const widgetBundleOnrequestDetail = async (widgetId: number, widgetDetailId: number, id: string) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/widget/widgetBundle/${widgetId}/${widgetDetailId}/${id}`)
}

export const widgetBundleOnrequestUpdate = async (
  params: IPropsBundleWidget,
  widgetId: number,
  widgetDetailId: number,
  id: string
) => {
  return await utils.HttpClient.put(
    `/api/v1/core/backoffice/widget/widgetBundle/${widgetId}/${widgetDetailId}/${id}`,
    params
  )
}

export const widgetBundleOnrequestDelete = async (params: IPropsDeleteWidgetBundle) => {
  return await utils.HttpClient.delete(
    `/api/v1/core/backoffice/widget/widgetBundle/${params.widgetId}/${params.widgetDetailId}/${params.id}`
  )
}
