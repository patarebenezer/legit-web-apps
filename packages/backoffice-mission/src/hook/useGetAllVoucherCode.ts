import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetAllVoucherCode = () => {
  return useQuery(['voucher-code-dropdown'], async () => {
    const { data } = await services.taskOnRequestVoucherCode()
    return data
  })
}

export default useGetAllVoucherCode
