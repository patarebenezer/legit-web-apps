import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListOutlet = (props: any) => {
  const { brandIds } = props

  const data = useQuery(
    ['outlet-dropdown-pop-up-pwa', brandIds],
    async () => {
      return services.popUpPWAOnrequestListOutlet({ brandIds })
    },
    {}
  )

  return data
}

export default useGetListOutlet
