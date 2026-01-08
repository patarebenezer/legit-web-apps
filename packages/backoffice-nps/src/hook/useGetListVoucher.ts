import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListVoucher = () => {
  const data = useQuery(['voucher-active-dropdown-general'], async () => {
    return await services.GeneralSurveyOnrequestListVoucher()
  })
  return data
}

export default useGetListVoucher
