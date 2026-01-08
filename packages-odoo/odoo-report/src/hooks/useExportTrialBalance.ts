import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListBodyExportWithPrevDate } from 'src/types'

const useReportTrialBalance = () => {
  const data = useMutation(async (payload: IListBodyExportWithPrevDate) => {
    return await services.reportExportTrialBalance(payload)
  })
  return data
}

export default useReportTrialBalance
