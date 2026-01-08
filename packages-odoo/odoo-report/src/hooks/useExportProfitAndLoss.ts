import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListBodyExportWithPrevDate } from 'src/types'

const useExportProfitAndLoss = () => {
  const data = useMutation(async (payload: IListBodyExportWithPrevDate) => {
    return await services.reportExportProfitAndLoss(payload)
  })
  return data
}

export default useExportProfitAndLoss
