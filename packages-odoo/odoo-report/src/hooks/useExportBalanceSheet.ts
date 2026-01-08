import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListBodyExportWithoutPrevDate } from 'src/types'

const useReportBalanceSheet = () => {
  const data = useMutation(async (payload: IListBodyExportWithoutPrevDate) => {
    return await services.reportExportBalanceSheet(payload)
  })
  return data
}

export default useReportBalanceSheet
