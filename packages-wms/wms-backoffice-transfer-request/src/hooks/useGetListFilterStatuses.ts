import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiFilterStatuses } from '../types'

const useGetListFilterStatuses = () => {
  const data = useQuery<IApiFilterStatuses>(['transfer-request-list-filter-statuses'], async () => {
    const filter = {
      code: 'TRANSFER_REQUEST_STATUS'
    }

    const { data: axiosData } = await services.transferRequestOnrequestGetListFilterStatuses(filter)
    return axiosData
  })

  return data
}

export default useGetListFilterStatuses
