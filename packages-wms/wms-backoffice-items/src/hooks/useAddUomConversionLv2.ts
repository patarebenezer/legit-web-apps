import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddUomConversionLv2 } from '../types'

const useAddUomConversionLv2 = () => {
  const data = useMutation(async (payload: IPropsAddUomConversionLv2) => {
    return await services.itemsOnrequestAddUomConversionLv2(payload)
  })
  return data
}

export default useAddUomConversionLv2
