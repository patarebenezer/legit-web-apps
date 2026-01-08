import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  id: string
}

const useGetDetailMembership = (props: IProps) => {
  const { id } = props

  const data = useQuery(
    ['member-detail', id], // format brand-table-data it namaModule-table-listData
    async () => {
      return await services.masterMembershipOnrequestDetail(id)
    },
    {
      enabled: id !== '-99'
    }
  )
  return data
}

export default useGetDetailMembership
