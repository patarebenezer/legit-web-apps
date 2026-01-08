import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { AxiosError } from 'axios'
import type { TApiResponseRackByCode } from 'src/types'

const useGetRackByCode = () => {
  const data = useMutation<TApiResponseRackByCode, AxiosError, string>(async (uniqueCode: string) => {
    const response = await services.getRackByCode(uniqueCode)
    if (response?.status !== 200) return Promise.reject('Error while getting rack')
    return response.data
  })

  return data
}

export default useGetRackByCode
