import * as services from 'src/service'
import { useMutation } from '@tanstack/react-query'

/* Type Imports */
import type { IApiPrintJobOrderResponse } from 'src/types'

type TParams = {
  jobOrderId: string
}

const useGetJobOrderPrintData = () => {
  const data = useMutation<IApiPrintJobOrderResponse, unknown, TParams>(async params => {
    const { data: axiosData } = await services.jobOrderOnRequestPrint(params.jobOrderId)
    return axiosData
  })

  return data
}

export default useGetJobOrderPrintData
