import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListBodyReportJournal } from 'src/types'

const useReportJournal = () => {
  const data = useMutation(async (payload: IListBodyReportJournal) => {
    const { data: axiosData } = await services.reportJournal(payload)
    return axiosData
  })
  return data
}

export default useReportJournal
