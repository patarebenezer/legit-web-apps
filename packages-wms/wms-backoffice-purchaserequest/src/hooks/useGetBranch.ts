import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseBranch } from '../types'

interface IProps {
  search: string
}

const useGetMasterWarehouseBranch = (props: IProps) => {
  const { search } = props
  const data = useQuery<IApiResponseBranch>(['master-warehouse-branch', search], async () => {
    const filter = {
      search: search
    }
    return await services.getBranch(filter)
  })
  return data
}

export default useGetMasterWarehouseBranch
