import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'
import { payloadUploadBulk } from 'src/types'

const useUploadBulkJournalHr = () => {
  const data = useMutation(async (payload: payloadUploadBulk) => {
    const { data: axiosData } = await services.bulkJournal(payload)
    return axiosData
  })
  return data
}

export default useUploadBulkJournalHr
