import * as utils from '@backoffice/utils'
import { IPropsGetListBrand, IPropsGetListSalesMode, MenuPriceUpdated, PayloadAddMenuTemplate } from '../types'

export const onGetListMenuTemplate = async (params: any) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/menuTemplate/inquireListMenuTemplate`, params)
}

export const onDeleteMenuTemplate = async (params: any) => {
  return await utils.HttpClient.delete(`/api/outlet/v2/core/backoffice/menuTemplate/${params.menuTemplateId}`, {
    data: params
  })
}

export const onAddMenuTemplate = async (params: PayloadAddMenuTemplate) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/menuTemplate`, params)
}

export const onGetDetailMenuTemplate = async (params: any) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/menuTemplate/${params.menuTemplateId}`)
}

export const onUpdateMenuTemplate = async ({
  menuTemplateId,
  payload
}: {
  menuTemplateId: string
  payload: PayloadAddMenuTemplate
}) => {
  return await utils.HttpClient.put(`/api/outlet/v2/core/backoffice/menuTemplate/${menuTemplateId}`, payload)
}

export const menuTemplateListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/brand/inquireListBrand', params)
}

export const menuTemplateListSalesMode = async (params: IPropsGetListSalesMode) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/salesMode/inquireListSalesMode', params)
}

export const menuTemplateListOutletBrand = async (params: any) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/outlet/inquireListOutletByBrandIds', params)
}

export const menuTemplateOnLoadMenuCategory = async (params: any) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/menucategory/inquireListMenuCategory`, params)
}

export const menuTemplateListMenuCategory = async (params: any) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/menucategory/inquireByMenuTemplate/${params.id}`)
}

export const menuTemplateListOutletCount = async (params: any) => {
  return await utils.HttpClient.post(
    `/api/outlet/v2/core/backoffice/outlet/getListOutlet/${params.menuTemplateId}`,
    params
  )
}

export const menuTemplateListPrice = async (params: any) => {
  return await utils.HttpClient.get(
    `/api/outlet/v2/core/backoffice/menuTemplate/getListPrice/${params.menuTemplateId}`,
    params
  )
}

export const menuTemplateOnEditPrice = async ({
  menuTemplatePricing,
  menuTemplateId
}: {
  menuTemplatePricing: Array<MenuPriceUpdated>
  menuTemplateId: string
}) => {
  return await utils.HttpClient.put(`/api/outlet/v2/core/backoffice/menuTemplate/updatePrice/${menuTemplateId}`, {
    menuTemplatePricing
  })
}

export const GetListTax = async () => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/enum/inquireTaxValue`)
}
