import { useQuery } from '@tanstack/react-query'
import { IPropsDetailVoucher } from 'src/types'
import * as services from '../service/index'

const useGetDetailVoucher = (props: IPropsDetailVoucher) => {
  const { voucherID } = props

  const data = useQuery(
    ['voucher-detail', voucherID],
    async () => {
      return await services.voucherOnRequestDetailProgram({ voucherID })
    },
    {
      enabled: Boolean(voucherID),
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDetailVoucher
