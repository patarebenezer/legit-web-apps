import * as services from 'src/service'
import { useMutation } from '@tanstack/react-query'

import type { AxiosError } from 'axios'
import type { IApiMasterWarehouseListResponse } from 'src/types'

const useGetListMasterWarehouse = () => {
  const data = useMutation<IApiMasterWarehouseListResponse, AxiosError, string>(async (search: string) => {
    const response = await services.userOnRequestGetMasterWarehouseList(search)
    if (!response) return Promise.reject('An error occurred while fetching master warehouse list')
    return response.data
  })

  return data
}

export default useGetListMasterWarehouse
