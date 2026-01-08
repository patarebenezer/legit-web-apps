import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetVocuherCodeByTransactionType = ({ transactionType }: any) => {
  return useQuery(
    ['voucher-code-dropdown', transactionType],
    async () => {
      const { data } = await services.missionOnRequestVoucherCode({ transactionType })
      return data
    },
    {
      enabled: Boolean(transactionType)
    }
  )
}

export default useGetVocuherCodeByTransactionType
