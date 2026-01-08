import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiTaxResponse } from 'src/types'

type IProps = {
  name: string
}

const useGetTaxList = (params: IProps) => {
  const { name } = params

  const data = useQuery<IApiTaxResponse>(['tax-list', name], async () => {
    const { data: axiosData } = await services.getListTax(name)
    return axiosData
  })

  return data
}

export default useGetTaxList
