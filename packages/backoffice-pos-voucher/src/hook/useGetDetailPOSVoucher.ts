import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailPOSVoucher = (props: { id: string }) => {
  const { id } = props

  const data = useQuery(
    ['pos-voucher-detail', id],
    async () => {
      return await services.posVoucherOnRequestDetail({ id })
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDetailPOSVoucher
