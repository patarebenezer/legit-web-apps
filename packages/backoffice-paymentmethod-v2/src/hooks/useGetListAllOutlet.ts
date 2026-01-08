import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListAllOutlet = () => {
  const data = useMutation(async (payload: any) => {
    return await services.onGetListAllOutlet(payload)
  })
  return data
}

export default useGetListAllOutlet
