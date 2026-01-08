import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListOutletCount = () => {
  const data = useMutation(async (payload: any) => {
    const filter = {
      pageSize: 1000,
      pageIndex: 0,
      menuTemplateId: payload?.searchFilter || ''
    }
    return await services.menuTemplateListOutletCount(filter)
  })
  return data
}

export default useGetListOutletCount
