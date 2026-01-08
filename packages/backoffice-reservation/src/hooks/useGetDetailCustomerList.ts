import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  id: string
}

const useGetDetailCustomerList = (props: IProps) => {
  const { id } = props

  const data = useQuery(
    ['customers-detail-reservation', id], // format brand-table-data it namaModule-table-listData
    async () => {
      return await services.reservationOnrequestDetailBrandGroup(id)
    },
    {
      enabled: Boolean(id)
    }
  )
  return data
}

export default useGetDetailCustomerList
