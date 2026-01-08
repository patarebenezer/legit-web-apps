import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListBodyTrialBalance } from 'src/types'

const useReportTrialBalance = () => {
  const data = useMutation(async (payload: IListBodyTrialBalance) => {
    const { data: axiosData } = await services.reportTrialBalance(payload)
    return axiosData
  })
  return data
}

export default useReportTrialBalance
