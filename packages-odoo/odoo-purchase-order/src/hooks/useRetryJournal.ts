import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'

const useRetryJournal = () => {
  const data = useMutation(async (payload: string) => {
    const { data: axiosData } = await services.retryJournal(payload)
    return axiosData
  })
  return data
}

export default useRetryJournal
