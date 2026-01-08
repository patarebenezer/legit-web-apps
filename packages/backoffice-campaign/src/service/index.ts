import * as utils from '@backoffice/utils'
import { TGetCampaignListParams, TCampaignMutation, TCampaign } from 'src/types'

export const getListCampaign = async (params: TGetCampaignListParams) => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/campaign', { params })
}

export const addCampaign = async (params: TCampaign) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/campaign', params)
}

export const editCampaign = async (campaignId: string, params: TCampaignMutation) => {
  return await utils.HttpClient.put('/api/v1/core/backoffice/campaign/' + campaignId, params)
}

export const getCampaign = async (campaignId: string) => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/campaign/' + campaignId)
}

export const deleteCampaign = async (campaignId: string) => {
  return await utils.HttpClient.delete('/api/v1/core/backoffice/campaign/' + campaignId)
}

//

export const getListBrands = async () => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', {
    group: '',
    status: '',
    search: ''
  })
}

export const getListCustomerGroup = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/tag/status?status=active')
}

export const getListTier = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/tier')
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

export const validatePath = async (path: string, queryParams: string = '') => {
  let queryString = queryParams ? `?id=${queryParams}` : ''
  return await utils.HttpClient.get(`/api/v1/core/backoffice/campaign/${path}/validate${queryString}`)
}
