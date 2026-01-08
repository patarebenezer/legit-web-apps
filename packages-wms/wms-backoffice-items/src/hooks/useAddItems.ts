import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddItemsBundle } from '../types'

const useAddItems = () => {
  const data = useMutation(async (payload: IPropsAddItemsBundle) => {
    return await services.itemsOnrequestAdd(payload)
  })
  return data
}

export default useAddItems
