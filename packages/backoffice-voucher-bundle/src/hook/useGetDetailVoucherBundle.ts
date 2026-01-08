import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailVoucherBundle = (props: { voucherId: string }) => {
  const { voucherId } = props

  const data = useQuery(
    ['voucher-bundle-detail', voucherId],
    async () => {
      return await services.voucherBundleOnRequestDetail({ voucherId })
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDetailVoucherBundle
