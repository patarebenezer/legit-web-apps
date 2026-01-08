import * as utils from '@backoffice/utils'
import {
  IPropsGetDataBrand,
  IPropsGetListSalesMode,
  IPropsGetListOutlet,
  IPropsGetPaymentMethod,
  IPropsTransactionReport,
  IPropsTopWorstSalesMenu,
  IPropsCategoryOutletByOutletId,
  IPropsGetTotalCancelOrder
} from 'src/types'

export const outletV2OnrequestBrandGroup = async () => {
  return await utils.HttpClient.get('/api/outlet/v2/core/backoffice/brand/inquireBrandGroup')
}

export const outletV2OnrequestDataBrand = async (params: IPropsGetDataBrand) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/brand/inquireListBrand', params)
}

export const dashboardSalesRequestDataSalesMode = async (params: IPropsGetListSalesMode) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/salesMode/inquireListSalesMode', params)
}

export const dashboardSalesRequestGetListOutlet = async (params: IPropsGetListOutlet) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/outlet/inquireListOutlet', params)
}

export const dashboardSalesRequestListPaymentMethod = async (params: IPropsGetPaymentMethod) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/paymentMethod/inquireListPaymentMethod`, params)
}

export const dashboardSalesRequestTransactionReport = async (params: IPropsTransactionReport) => {
  return await utils.HttpClient.post('/api/outlet/v1/pos/sales/transactionReport', params)
}

export const dashboardSalesRequestTopWorstSalesMenu = async (params: IPropsTopWorstSalesMenu) => {
  return await utils.HttpClient.post('/api/outlet/v1/pos/sales/inquireTopWorstSalesMenu', params)
}

export const dashboardSalesRequestCategoryOutletByOutletId = async (params: IPropsCategoryOutletByOutletId) => {
  return await utils.HttpClient.post(
    'api/outlet/v2/core/backoffice/menucategory/inquiryCategoryBySalesOutletBrand',
    params
  )
}

export const dashboardSalesRequestGetTotalCancelOrder = async (params: IPropsGetTotalCancelOrder) => {
  return await utils.HttpClient.post('/api/outlet/v1/pos/order/getTotalCancelOrder', params)
}
