import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddOutlet } from '../types'

const useAddOutlet = () => {
  const data = useMutation(async (payload: IPropsAddOutlet) => {
    return await services.outletV2OnrequestAdd(payload)
  })
  return data
}

export default useAddOutlet
