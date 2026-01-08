import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { IApiGRdropdown, IPropsGetDropdownGrNumber } from 'src/types'

const useGetGrNumber = (props: IPropsGetDropdownGrNumber) => {
  const { purchaseOrderId } = props

  const data = useQuery<IApiGRdropdown>(
    ['gr-number-dropdown-return', props],
    async () => {
      const { data: axiosData } = await services.getDropdownGrNumber(props)
      return axiosData
    },
    { enabled: Boolean(purchaseOrderId), cacheTime: 0 }
  )

  return data
}

export default useGetGrNumber
