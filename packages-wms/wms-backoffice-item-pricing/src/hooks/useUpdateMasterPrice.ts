import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsEditPrice } from 'src/types'

const useUpdateMasterPrice = () => {
  const data = useMutation(async (payload: IPropsEditPrice) => {
    return await services.updateMasterPriceApi(payload)
  })
  return data
}

export default useUpdateMasterPrice
