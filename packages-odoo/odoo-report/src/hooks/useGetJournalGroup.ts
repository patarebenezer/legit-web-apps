import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'

const useGetJournalGroup = () => {
  const data = useMutation(async (payload: number[]) => {
    const { data: axiosData } = await services.getDataJournalGroup(payload)
    return axiosData
  })
  return data
}

export default useGetJournalGroup
