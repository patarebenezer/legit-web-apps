import * as utils from '@prpo/utils'
import {
  IUpdateRoleMenu,
  IGetWareHouse,
  IUpdateWarehouse,
  IGetDataRoleMenu,
  IFormAddPicEmail,
  IFormUpdatePicEmail,
  IPayloadDeletePicEmail
} from 'src/types'

export const roleGetList = async () => {
  return await utils.HttpClient.get(`/api/role`)
}

export const getUserListRole = async () => {
  return await utils.HttpClient.get(`api/user/getuserlist`)
}

export const getRoleMenu = async (params: IGetDataRoleMenu) => {
  return await utils.HttpClient.get(`api/user/getusermenu`, { params })
}

export const getWarehouse = async (params: IGetWareHouse) => {
  return await utils.HttpClient.get(`api/user/getuserwhse`, { params })
}

export const updateRoleMenu = async (params: IUpdateRoleMenu) => {
  return await utils.HttpClient.post(`/api/user/updateusermenu?role_id=${params.role_id}`, params.selectedMenu)
}

export const updateWarehouse = async (params: IUpdateWarehouse) => {
  return await utils.HttpClient.post(
    `/api/user/updateuserwhse?userid=${params.userId}&site_code=${params.site_code}`,
    params.selectedUserWarehouse
  )
}

// PIC EMAIL
export const masterWarehouse = async (params: any) => {
  return await utils.HttpClient.get(`/api/masterdata/warehouses`, { params })
}

export const getListPicEmail = async (params: any) => {
  return await utils.HttpClient.get(`/api/masterdata/GetPic`, { params })
}

export const getUserDataList = async () => {
  return await utils.HttpClient.get(`/api/user/GetUserDataList`)
}

export const createPicEmail = async (params: IFormAddPicEmail) => {
  return await utils.HttpClient.post('/api/masterdata/CreatePic', params)
}

export const updatePicEmail = async (params: IFormUpdatePicEmail) => {
  return await utils.HttpClient.post('/api/masterdata/UpdatePic', params)
}

export const deletePic = async (params: IPayloadDeletePicEmail) => {
  return await utils.HttpClient.post('/api/masterdata/DeletePic', params)
}
