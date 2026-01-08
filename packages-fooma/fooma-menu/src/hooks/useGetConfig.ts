import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetAllCart = () => {
  const data: any = useMutation(['get-config'], () => {
    return services.getConfig()
  })

  return data
}

export default useGetAllCart
