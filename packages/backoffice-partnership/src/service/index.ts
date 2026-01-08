import * as utils from '@backoffice/utils'
import { IPropsList, IPropsGetListBrand, IListMember, IPropsPartnership, IPropsGetMember } from '../types'

export const partnershipOnRequestListTable = async (params: IPropsList) => {
  return await utils.HttpClientPartnership.get('/api/v1/backoffice/partnership/membershipContent', {
    headers: {
      apiKey: process.env.NEXT_PUBLIC_API_KEY
    },
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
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

export const partnershipOnrequestAutoFillMember = async (params: { value: string }) => {
  return await utils.HttpClient.get('/api/v1/backoffice/user/searchByPhoneNumber', {
    params: {
      ...(params.value ? { value: params.value } : {})
    }
  })
}

export const partnershipOnRequestListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const partnershipOnRequestAdd = async (params: IPropsPartnership, filter: any) => {
  return await utils.HttpClientPartnership.post('/api/v1/backoffice/partnership/membershipContent', params, {
    headers: {
      apiKey: process.env.NEXT_PUBLIC_API_KEY,
      Authorization: `Bearer ${filter.token}`,
      userId: filter.userId
    }
  })
}

export const partnershipOnRequestDetail = async (params: { partnershipId: string }) => {
  return await utils.HttpClientPartnership.get(
    `/api/v1/backoffice/partnership/membershipContent/${params.partnershipId}`,
    {
      headers: {
        apiKey: process.env.NEXT_PUBLIC_API_KEY
      }
    }
  )
}

export const partnershipOnRequestUpdate = async (params: IPropsPartnership, id: string, filter: any) => {
  return await utils.HttpClientPartnership.put(`/api/v1/backoffice/partnership/membershipContent/${id}`, params, {
    headers: {
      apiKey: process.env.NEXT_PUBLIC_API_KEY,
      Authorization: `Bearer ${filter.token}`,
      userId: filter.userId
    }
  })
}

export const partnershipOnrequesDeleteMember = async (params: { memberId: string | undefined }, filter: any) => {
  return await utils.HttpClientPartnership.delete(`/api/v1/backoffice/partnership/membershipInfo/${params.memberId}`, {
    headers: {
      apiKey: process.env.NEXT_PUBLIC_API_KEY,
      Authorization: `Bearer ${filter.token}`,
      userId: filter.userId
    },
    params
  })
}

export const partnershipOnrequestGetDropdownContent = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/content/dropdown')
}

export const documentUploader = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/imports', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.log('error>imageUploader', error)
  }
}

export const partnershipOnrequestExportListPartnership = async (params: any) => {
  return await utils.HttpClientPartnership.get('/api/v1/backoffice/partnership/export', {
    params,
    responseType: 'blob',
    headers: {
      apiKey: process.env.NEXT_PUBLIC_API_KEY
    }
  })
}

export const partnershipOnrequestExportListPartnershipMember = async (params: any, id: string) => {
  return await utils.HttpClientPartnership.get(`/api/v1/backoffice/partnership/export/${id}`, {
    params,
    responseType: 'blob',
    headers: {
      apiKey: process.env.NEXT_PUBLIC_API_KEY
    }
  })
}

export const getListMemberFromUploadFile = async (urlId: string) => {
  return await utils.HttpClientPartnership.get(`/api/v1/backoffice/partnership/membershipInfo/preview/${urlId}`, {
    headers: {
      apiKey: process.env.NEXT_PUBLIC_API_KEY
    }
  })
}

export const getListMemberFromPartnershipId = async (params: IPropsGetMember, partnershipId: string, filters: any) => {
  return await utils.HttpClientPartnership.get(`/api/v1/backoffice/partnership/membershipInfo/${partnershipId}`, {
    params,
    headers: {
      apiKey: process.env.NEXT_PUBLIC_API_KEY,
      userId: filters.userId
    }
  })
}

export const partnershipOnRequestAddMember = async (params: IListMember, filter: any, id: string) => {
  return await utils.HttpClientPartnership.post(`/api/v1/backoffice/partnership/membershipInfo/${id}`, params, {
    headers: {
      apiKey: process.env.NEXT_PUBLIC_API_KEY,
      userId: filter.userId
    }
  })
}

export const partnershipOnrequestGetDropdownCountryCode = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/country')
}
