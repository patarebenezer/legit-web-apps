import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IProductTempSubmit } from '../types'

const useSubmitTemp = () => {
  const data = useMutation(async (payload: IProductTempSubmit) => {
    const tempUID = payload.masterProductTempId
    return await services.itemsTempSubmit(tempUID)
  })
  return data
}

export default useSubmitTemp
