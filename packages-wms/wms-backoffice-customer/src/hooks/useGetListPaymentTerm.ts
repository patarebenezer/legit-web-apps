import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiTaxResponse } from 'src/types'

type IProps = {
  name: string
}

const useGetListPaymentTerm = (params: IProps) => {
  const { name } = params

  const data = useQuery<IApiTaxResponse>(['payment-term-list', name], async () => {
    const { data: axiosData } = await services.getListPaymentTerm(name)
    return axiosData
  })

  return data
}

export default useGetListPaymentTerm
