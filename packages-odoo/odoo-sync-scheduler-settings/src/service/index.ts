import * as utils from '@odoo/utils'

export const refreshToken = async (params: { refresh_token: string }) => {
  return await utils.HttpClient.post(`/api/v1/auth/refresh_token`, params)
}

export const getSchedule = async (page: number, pageSize: number, params: any) => {
  return await utils.HttpClient.get(`api/v1/get_schedule/${page}/${pageSize}`, {
    params,
    headers: {
      'API-Key': process.env.NEXT_PUBLIC_API_KEY
    }
  })
}

export const postSchedule = async (params: any) => {
  return await utils.HttpClient.post(`api/v1/post_schedule`, params)
}

export const putSchedule = async (params: any) => {
  return await utils.HttpClient.put(`api/v1/put_schedule`, params)
}
