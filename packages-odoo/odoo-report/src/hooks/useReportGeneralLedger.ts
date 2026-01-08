import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListBodyGeneralLedger } from 'src/types'

const useReportGeneralLedger = () => {
  const data = useMutation(async (payload: IListBodyGeneralLedger) => {
    const { data: axiosData } = await services.reportGeneralLedger(payload)
    return axiosData
  })
  return data
}

export default useReportGeneralLedger
