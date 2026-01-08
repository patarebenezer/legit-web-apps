import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { AxiosError } from 'axios'

const useGetExcelTemplate = () => {
  const data = useMutation<Blob, AxiosError>(async () => {
    const response = await services.getExcelTemplate()
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useGetExcelTemplate
