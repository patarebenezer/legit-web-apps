import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  id: string
}

const useGetDetailCustomerList = (props: IProps) => {
  const { id } = props

  const data = useQuery(
    ['customer-detail', id], // format brand-table-data it namaModule-table-listData
    async () => {
      return await services.customerListOnrequestDetailBrandGroup(id)
    },
    {
      enabled: id !== '-99'
    }
  )
  return data
}

export default useGetDetailCustomerList
