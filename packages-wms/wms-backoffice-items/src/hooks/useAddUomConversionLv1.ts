import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddUomConversionLv1 } from '../types'

const useAddUomConversionLv1 = () => {
  const data = useMutation(async (payload: IPropsAddUomConversionLv1) => {
    return await services.itemsOnrequestAddUomConversionLv1(payload)
  })
  return data
}

export default useAddUomConversionLv1
