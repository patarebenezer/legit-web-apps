import { useMutation } from '@tanstack/react-query'
// import { IPropsDeleteVariantCategory } from 'src/types'
import * as services from '../service/index'

const useDeleteListRole = () => {
  const data = useMutation(async (payload: any) => {
    return await services.onDeleteListRole(payload)
  })
  return data
}

export default useDeleteListRole
