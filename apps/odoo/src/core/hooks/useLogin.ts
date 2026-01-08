import { useMutation } from '@tanstack/react-query'
import * as utils from '@odoo/utils'

const useLogin = () => {
  const data = useMutation(async (payload: any) => {
    try {
      return await utils.HttpClient.post('/api/v1/auth/login_google', payload)
    } catch (error) {
      console.log('error>>Onrequest', error)
    }
  })
  return data
}

export default useLogin
