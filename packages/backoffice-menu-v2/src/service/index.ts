import * as utils from '@backoffice/utils'
import {
  IPropsListMenu,
  IPropsAddMenu,
  IPropsGetListPreferences,
  IPropListMenuCategory,
  IPropListMenuTag,
  IPropDetailVariantCategory,
  IPropListVariantCategory,
  IUploadImageByMenuCode
} from '../types'

export const menuOnrequestGetList = async (params: IPropsListMenu) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/product/inquireListProduct', params)
}

export const onRequestListBrandGroup = async () => {
  return await utils.HttpClient.get('/api/outlet/v2/core/backoffice/brand/inquireBrandGroup')
}

export const productOnrequestListPreferences = async (params: IPropsGetListPreferences) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/preference/inquireListPreference', params)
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

export const onRequestListMenuCategory = async (params: IPropListMenuCategory) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/menucategory/inquireListMenuCategory', params)
}

export const onRequestListMenuCategoryDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/menucategory/getMenuCategoryById/${id}`)
}

export const onRequestListMenuTag = async (params: IPropListMenuTag) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/tag/inquireListTag', params)
}

export const onRequestListVariantCategory = async (params: IPropListVariantCategory) => {
  return await utils.HttpClient.post(
    '/api/outlet/v2/core/backoffice/variantCategory/inquireListVariantCategory',
    params
  )
}

export const onRequestDetailVariantCategory = async (params: IPropDetailVariantCategory) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/variantCategory/detailVariantCategory', params)
}

export const onRequestAddMenu = async (params: IPropsAddMenu) => {
  try {
    return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/product', params)
  } catch (error) {
    console.log('error>productOnrequestAdd', error)
  }
}

export const onRequestGetDetailMenu = async (id: string) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/product/${id}`)
}

export const onRequestUpdateMenu = async (params: IPropsAddMenu, id: string) => {
  try {
    return await utils.HttpClient.put(`/api/outlet/v2/core/backoffice/product/${id}`, params)
  } catch (error) {
    console.log('error>productOnrequestAdd', error)
  }
}

export const onRequestRestoreMenu = async (id: string) => {
  return await utils.HttpClient.put(`/api/outlet/v2/core/backoffice/product/restore/${id}`)
}

export const onSubmitFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/product/import`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    }
  })
}

export const onRequestMenuPricelist = async (params: any) => {
  return await utils.HttpClient.post(
    `/api/outlet/v2/core/backoffice/menuTemplate/inquireListMenuTemplatePriceByMenuId/${params.id}`,
    params
  )
}

export const GetListTax = async () => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/enum/inquireTaxValue`)
}

export const onRequestBulkUploadImageByMenuCode = async (params: IUploadImageByMenuCode) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/product/bulkUploadImageByMenuCode', params)
}

export const onRequestListInventoryAlert = async () => {
  return await utils.HttpClient.get('/api/outlet/v2/core/backoffice/enum/inquireInventoryLevelType')
}
