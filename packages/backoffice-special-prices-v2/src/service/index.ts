import * as utils from '@backoffice/utils'
import {
  IRequestListMenuTemplate,
  IRequestListOutletbyMenuTemplate,
  IRequestAddSpecialPrice,
  IPropsListSpecialPrice
} from '../types'

export const onRequestListMenuTemplate = async (params: IRequestListMenuTemplate) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/menuTemplate/inquireListMenuTemplate', params)
}

export const onRequestListCustomerGroup = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/tag', {
    params: {
      limit: 100,
      pageIndex: 0,
      orderBy: 'createdAt',
      sortBy: 'asc'
    }
  })
}

export const onRequestListMenubyMenuTemplate = async (menuTemplateId: string) => {
  return await utils.HttpClient.get(
    `/api/outlet/v2/core/backoffice/product/inquireListProductByMenuTemplateId/${menuTemplateId}`
  )
}

export const onRequestListOutletbyMenuTemplate = async (
  menuTemplateId: string,
  params: IRequestListOutletbyMenuTemplate
) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/outlet/getListOutlet/${menuTemplateId}`, params)
}

export const onRequestListMenuCategorybyMenuTemplate = async (menuTemplateId: string) => {
  return await utils.HttpClient.get(
    `/api/outlet/v2/core/backoffice/menucategory/inquireByMenuTemplate/${menuTemplateId}`
  )
}

export const onRequestAddSpecialPrice = async (params: IRequestAddSpecialPrice) => {
  try {
    return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/specialPrice', params)
  } catch (error) {
    console.log('error>oRrequestAdd', error)
  }
}

export const onRequestListSpecialPrice = async (params: IPropsListSpecialPrice) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/specialPrice/inquireListSpecialPrice', params)
}

export const onRequestDeleteSpecialPrice = async (id: string) => {
  return await utils.HttpClient.delete(`/api/outlet/v2/core/backoffice/specialPrice/${id}`)
}

export const onRequestDetailSpecialPrice = async (id: string) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/specialPrice/${id}`)
}

export const onRequestUpdateSpecialPrice = async (params: IRequestAddSpecialPrice, id: string) => {
  try {
    return await utils.HttpClient.put(`/api/outlet/v2/core/backoffice/specialPrice/${id}`, params)
  } catch (error) {
    console.log('error>oRrequestUpdate', error)
  }
}

export const onRequestListOutletCount = async (params: any) => {
  return await utils.HttpClient.post(
    `/api/outlet/v2/core/backoffice/outlet/inquireListOutletBySpecialPriceId/${params.id}`,
    params.pagination
  )
}
