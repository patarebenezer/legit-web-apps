import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListVoucherActive = () => {
  const data = useQuery(['voucher-active-dropdown'], async () => {
    return await services.missionOnrequestListVoucherActive()
  })
  return data
}

export default useGetListVoucherActive
