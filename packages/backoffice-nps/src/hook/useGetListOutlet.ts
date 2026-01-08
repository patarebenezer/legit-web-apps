import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListOutlet = (props: any) => {
  const { brandIds } = props

  const data = useQuery(
    ['outlet-dropdown-NPS', brandIds],
    async () => {
      return services.NPSOnrequestListOutlet({ brandIds })
    },
    {}
  )

  return data
}

export default useGetListOutlet
