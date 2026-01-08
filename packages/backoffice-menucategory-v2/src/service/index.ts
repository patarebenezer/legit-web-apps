import * as utils from '@backoffice/utils'

export const onGetListMenuCategory = async (params: any) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/menucategory/inquireListMenuCategory`, params)
}

export const onDeleteMenuCategory = async (params: any) => {
  return await utils.HttpClient.delete(`/api/outlet/v2/core/backoffice/menucategory/${params.menuCategoryId}`, {
    data: params
  })
}

export const onAddMenuCategory = async (params: any) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/menucategory/addMenuCategory`, params)
}

export const onGetListMenuCategotyById = async (params: any) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/menucategory/getMenuCategoryById/${params.id}`)
}

export const onUpdateListMenuCategotyById = async (params: any) => {
  return await utils.HttpClient.put(`/api/outlet/v2/core/backoffice/menucategory/updateMenuCategory`, params)
}
