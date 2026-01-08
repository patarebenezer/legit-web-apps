import * as utils from '@esbfinance/utils'
import { IPropsAddBrand } from '../types'

export const bankStatementOnrequestGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/bankstatement`, { params })
}

export const bankStatementDetailOnrequestGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/BankStatement/details/pagging`, { params })
}

export const uploadBankStatement = async (params: IPropsAddBrand) => {
  try {
    let data = new FormData()
    data.append('username', params.username)
    data.append('userfullname', params.userfullname)
    data.append('useremail', params.useremail)
    data.append('dept_code', params.dept_code)
    data.append('file', params.file[0])

    return await utils.HttpClient.post('/api/bankstatement/upload', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.log('error>brandOnrequestAdd', error)
  }
}
