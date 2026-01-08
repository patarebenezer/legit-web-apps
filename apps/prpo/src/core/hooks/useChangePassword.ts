import { useMutation } from '@tanstack/react-query'
import * as utils from '@prpo/utils'

const useChangePassword = () => {
  const data = useMutation(async (payload: any) => {
    try {
      return await utils.HttpClient.post('/api/user/changepassword', payload)
    } catch (error) {
      console.log('error>>Onrequest', error)
    }
  })
  return data
}

export default useChangePassword
