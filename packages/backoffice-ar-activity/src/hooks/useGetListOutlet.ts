import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListOutlet = (props: any) => {
  const { brandIds } = props

  const data = useQuery(
    ['outlet-dropdown', brandIds],
    async () => {
      return services.arOnrequestListOutlet({ brandIds })
    },
    {
      enabled: Boolean(brandIds.length)
    }
  )

  return data
}

export default useGetListOutlet
