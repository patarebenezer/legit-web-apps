import * as utils from '@backoffice/utils'
import { IPropsListARCharacters, IFormInput, IPropsDetailARCharactersID } from '../types'

export const ARCharacterstOnrequestGetList = async (params: IPropsListARCharacters) => {
  return await utils.HttpClient.get('/api/v1/backoffice/ar/character', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const ARCharactersOnrequestListEvent = async () => {
  return await utils.HttpClient.get('/api/v1/event/backoffice/ticket/event/dropdown')
}

export const ARCharactersOnrequestListCharacter = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/ar/character/dropdown/character')
}

export const ARCharactersOnrequestListPOSVoucher = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/pos/voucher/dropdown/ar')
}

export const ARCharactersOnrequestListCoins = async (params: IPropsListARCharacters) => {
  return await utils.HttpClient.get('/api/v1/backoffice/coin/type/ar_reward', {
    params: {
      limit: 100,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const ARCharactersOnrequestListRewards = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/ar/character/dropdown/reward')
}

export const ARCharactersOnrequestListVoucher = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/voucher/dropdown/ar')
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

export const ARCharactersOnRequestAddARCharacters = async (params: IFormInput) => {
  return await utils.HttpClient.post('/api/v1/backoffice/ar/character', params)
}

export const ARCharactersOnRequestDetailARCharacters = async (params: IPropsDetailARCharactersID) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/ar/character/${params.characterId}`)
}

export const ARCharactersOnRequestUpdateDetailARCharacters = async (params: IFormInput, id: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/ar/character/${id}`, params)
}
