import * as utils from '@prpo/utils'
import { FormSearchGRType } from 'src/types'

export const listSite = async () => {
  return await utils.HttpClient.get('/api/masterdata/sites')
}

export const listGR = async (params: FormSearchGRType) => {
  return await utils.HttpClient.get(`/api/masterdata/checkgr/${params.site_code}/${params.po_num}`)
}
