import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCategoryOutlet = (props: any) => {
  const { brandIds } = props

  const data = useQuery(
    ['outlet-dropdown', brandIds],
    async () => {
      return services.voucherOnrequestListOutlet({ brandIds })
    },
    {
      enabled: Boolean(brandIds.length)
    }
  )

  return data
}

export default useGetListCategoryOutlet
