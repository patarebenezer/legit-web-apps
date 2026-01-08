import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddTransferRequest } from '../types'

const useCheckItemsAvailability = () => {
  const data = useMutation(async (payload: IPropsAddTransferRequest) => {
    const { data: axiosData } = await services.transferRequestOnrequestCheckItemsAvailability(payload)
    return axiosData
  })

  return data
}

export default useCheckItemsAvailability
