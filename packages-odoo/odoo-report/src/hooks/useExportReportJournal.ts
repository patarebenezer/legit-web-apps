import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListBodyReportJournal } from 'src/types'

const useReportJournal = () => {
  const data = useMutation(async (payload: IListBodyReportJournal) => {
    return await services.reportExportJournal(payload)
  })
  return data
}

export default useReportJournal
