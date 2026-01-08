import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { IApiChechHasDraft } from 'src/types'

type IProps = {
  sites?: string
  masterWarehouseId?: number
}

const useGetCheckHasDraft = (params: IProps) => {
  const data = useQuery<IApiChechHasDraft>(
    ['stock-adjustment-check-has-draft', params],
    async () => {
      const { data: axiosData } = await services.getCheckHasDraft(params.sites, params.masterWarehouseId)
      return axiosData
    },
    { refetchOnWindowFocus: false }
  )

  return data
}

export default useGetCheckHasDraft
