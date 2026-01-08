import * as utils from '@backoffice/utils'
import {
  IPropsExportFile,
  IPropsListPreferences,
  IPropsAddPreferences,
  IPropsUpdatePreferences,
  IPropsDeletePreferences
} from '../types'

export const preferencesOnrequestGetList = async (params: IPropsListPreferences) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/preference/inquireListPreference', params)
}

export const preferencesOnrequestAdd = async (params: IPropsAddPreferences) => {
  try {
    return await utils.HttpClient.post('/api/v1/core/backoffice/preference/addPreference', params)
  } catch (error) {
    console.log('error>preferencesOnrequestAdd', error)
  }
}

export const preferencesOnrequestListCategory = async () => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/preference/inquireDropdown')
}

export const preferencesOnrequestDetail = async (id: number) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/preference/${id}`)
}

export const preferencesOnrequestUpdate = async (params: IPropsUpdatePreferences) => {
  return await utils.HttpClient.put('/api/v1/core/backoffice/preference/updatePreference', params)
}

export const preferencesOnrequestDelete = async (params: IPropsDeletePreferences) => {
  return await utils.HttpClient.delete(`/api/v1/core/backoffice/preference/${params.preferenceId}`)
}

export const preferencesOnRequestExportList = async (params: IPropsExportFile) =>
  await utils.HttpClient.get(`/api/v1/backoffice/core/export/preference`, {
    params,
    responseType: 'blob'
  })
