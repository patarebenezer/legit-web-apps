import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'

interface IProps {
  rfq_num: number
  globalFilter: string
}

const useGetDetailRfqApproval = (props: IProps) => {
  const { rfq_num, globalFilter } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<any>(
    ['rfqApprovalDetail', globalFilter, rfq_num],
    async () => {
      const filter = {
        query_search: globalFilter
      }

      if (rfq_num === 0) {
        return []
      } else {
        const { data: axiosData } = await services.rfqGetDetailRfqApproval(
          userData.user_whse.default_site_code,
          rfq_num,
          filter
        )
        return axiosData.result
      }
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetDetailRfqApproval
