import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListOutlet = (props: any) => {
  const { brandIds } = props

  const data = useQuery(
    ['outlet-dropdown-reservation', brandIds],
    async () => {
      return services.reservationOnrequestListOutlet({ brandIds })
    },
    {
      enabled: Boolean(brandIds)
    }
  )

  return data
}

export default useGetListOutlet
