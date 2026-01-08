import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListBodyExportWithoutPrevDate } from 'src/types'

const useReportGeneralLedger = () => {
  const data = useMutation(async (payload: IListBodyExportWithoutPrevDate) => {
    return await services.reportExportGeneralLedger(payload)
  })
  return data
}

export default useReportGeneralLedger
