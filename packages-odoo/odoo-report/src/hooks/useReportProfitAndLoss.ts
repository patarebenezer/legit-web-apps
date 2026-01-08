import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListBodyProfitAndLoss } from 'src/types'

const useReportProfitAndLoss = () => {
  const data = useMutation(async (payload: IListBodyProfitAndLoss) => {
    const { data: axiosData } = await services.reportProfitAndLoss(payload)
    return axiosData
  })
  return data
}

export default useReportProfitAndLoss
