import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { IApiChechHasDraft } from 'src/types'

type IProps = {
  sites?: string
  masterWarehouseId?: number
}

const useGetCheckHasDraft = (params: IProps) => {
  const { masterWarehouseId, sites } = params
  const data = useQuery<IApiChechHasDraft>(
    ['stock-adjustment-check-has-draft', masterWarehouseId, sites],
    async () => {
      const { data: axiosData } = await services.getCheckHasDraft(sites, masterWarehouseId)
      return axiosData
    },
    { refetchOnWindowFocus: false }
  )

  return data
}

export default useGetCheckHasDraft
