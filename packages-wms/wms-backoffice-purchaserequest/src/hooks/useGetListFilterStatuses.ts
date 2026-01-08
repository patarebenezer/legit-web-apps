import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiFilterStatuses } from '../types'

const useGetListFilterStatuses = () => {
  const data = useQuery<IApiFilterStatuses>(['purchase-request-list-filter-statuses'], async () => {
    const filter = {
      code: 'PURCHASE_REQUEST_STATUS'
    }

    const { data: axiosData } = await services.purchaseOnrequestGetListFilterStatuses(filter)
    return axiosData
  })

  return data
}

export default useGetListFilterStatuses
