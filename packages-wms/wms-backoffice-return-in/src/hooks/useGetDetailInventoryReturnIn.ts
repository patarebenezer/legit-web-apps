import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiReturnInInventoryDetailResponse } from 'src/types'

const useGetDetailInventoryReturnIn = () => {
  const data = useMutation<IApiReturnInInventoryDetailResponse, unknown, string>(
    async (transferReturnInventoryId: string) => {
      const { data: axiosData } = await services.returnInOnRequestGetDetailInventory(transferReturnInventoryId)
      return axiosData
    }
  )

  return data
}

export default useGetDetailInventoryReturnIn
