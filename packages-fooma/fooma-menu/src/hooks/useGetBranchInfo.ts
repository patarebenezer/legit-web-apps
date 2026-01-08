import { useQuery } from '@tanstack/react-query'
import { IPayloadGetBrandInfo } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetBranchInfo = (props: IPayloadGetBrandInfo) => {
  const data: any = useQuery(
    ['get-branch-id'],
    () => {
      return services.getBrandInfo(props)
    },
    { enabled: props.brandId !== '' }
  )

  return data
}

export default useGetBranchInfo
