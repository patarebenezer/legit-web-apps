import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'
import type { AxiosError } from 'axios'

const useGetExportData = () => {
  const data = useMutation<Blob, AxiosError>(async () => {
    const response = await services.getExportData()
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useGetExportData
