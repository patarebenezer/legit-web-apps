import * as utils from '@backoffice/utils'
import {
  IPropsListProduct,
  IPropsAddProduct,
  IPropsGetListBrand,
  IPropsGetListOutlet,
  IPropsGetListCategory,
  IPropsGetListPreferences,
  IPropsDetailProduct,
  IPropsUpdateProduct,
  IPropsGetVariantList,
  IPropsUpdateVariant,
  IPropsAddCategory,
  IPropsDeleteProduct
} from '../types'

export const productOnrequestGetList = async (params: IPropsListProduct) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/product/inquireListProduct', params)
}

export const productOnrequestAdd = async (params: IPropsAddProduct) => {
  try {
    return await utils.HttpClient.post('/api/v1/core/backoffice/product', params)
  } catch (error) {
    console.log('error>productOnrequestAdd', error)
  }
}

export const productOnrequestListBrandGroup = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/brand/inquireBrandGroup')
}

export const productOnrequestListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const productOnrequestListOutlet = async (params: IPropsGetListOutlet) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/outlet/inquireListOutletBrand', params)
}

export const productOnrequestListCategory = async (params: IPropsGetListCategory) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/category/inquireListCategory', params)
}

export const productOnrequestListCategoryOutlet = async () => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/menuCategoryOutlet/inquireListMenuCategoryOutlet')
}

export const productOnrequestListPreferences = async (params: IPropsGetListPreferences) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/preference/inquireListPreference', params)
}

export const onRequestDetailProduct = async (params: IPropsDetailProduct) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/product/${params.productId}`)
}

export const productOnrequestDetail = async (id: number) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/product/${id}`)
}

export const productOnrequestUpdate = async (params: IPropsUpdateProduct, id: string) => {
  return await utils.HttpClient.put(`/api/v1/core/backoffice/product/${id}`, params)
}

export const productOnrequestDelete = async (params: IPropsDeleteProduct) => {
  return await utils.HttpClient.delete(`/api/v1/core/backoffice/product/${params.productId}`)
}

export const productOnrequestListTransaction = async () => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/transactionType/inquireListTransactionType')
}

export const productOnrequestVariantList = async (params: IPropsGetVariantList) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/variant/inquireListVariant', params)
}

export const variantOnrequestAdd = async (productId: string, variantCategoryId: number) => {
  try {
    return await utils.HttpClient.put(
      `/api/v1/core/backoffice/product/${productId}/addVariantCategory/${variantCategoryId}`
    )
  } catch (error) {
    console.log('error>variantOnrequestAdd', error)
  }
}

export const variantOnrequestUpdate = async (params: IPropsUpdateVariant, id: number) => {
  return await utils.HttpClient.put(`/api/v1/core/backoffice/variant/${id}`, params)
}

export const variantOnrequestDetailVariant = async (id: number) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/variant/${id}`)
}

export const variantOnrequestListCategoryVariant = async () => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/variant/category/inquireListVariantCategories')
}

export const categoryOnrequestAdd = async (params: IPropsAddCategory) => {
  try {
    return await utils.HttpClient.post('/api/v1/core/backoffice/variant/category', params)
  } catch (error) {
    console.log('error>categoryReqAdd', error)
  }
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

export const productOnrequestExportListProduct = async (params: any) => {
  return await utils.HttpClient.get('/api/v1/backoffice/core/export/product', { params, responseType: 'blob' })
}
