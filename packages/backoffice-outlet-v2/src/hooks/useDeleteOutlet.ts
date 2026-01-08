import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDeleteOutlet } from '../types'

const useDeleteOutlet = () => {
  const data = useMutation(async (payload: IPropsDeleteOutlet) => {
    return await services.outleV2tOnrequestDelete(payload)
  })
  return data
}

export default useDeleteOutlet
