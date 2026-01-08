import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useRefreshToken = () => {
  const data = useMutation(async (token: string) => {
    const { data: axiosData } = await services.refreshToken({
      refresh_token: token
    })
    return axiosData.data
  })
  return data
}

export default useRefreshToken
