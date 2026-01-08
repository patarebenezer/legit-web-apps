import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddUom } from '../types'

const useAddUom = () => {
  const data = useMutation(async (payload: IPropsAddUom) => {
    return await services.uomOnrequestAdd(payload)
  })
  return data
}

export default useAddUom
