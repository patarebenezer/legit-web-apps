import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListVoucherTable = (props: { eventId: string }) => {
  const { eventId } = props
  const data = useQuery(
    ['list-voucher'],
    async () => {
      const filter = {
        limit: 9997,
        orderBy: '',
        pageIndex: null,
        search: '',
        sortBy: ''
      }

      const { data: axiosData } = await services.presaleOnrequestFindPresaleVoucher(eventId, filter)
      return axiosData
    },
    {
      enabled: !!eventId,
      keepPreviousData: true
    }
  )
  return data
}

export default useGetListVoucherTable
