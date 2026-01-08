import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListBodyBalanceSheet } from 'src/types'

const useReportProfitAndLoss = () => {
  const data = useMutation(async (payload: IListBodyBalanceSheet) => {
    const { data: axiosData } = await services.reportBalanceSheet(payload)
    return axiosData
  })
  return data
}

export default useReportProfitAndLoss
