import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCategoryOutlet = (props: any) => {
  const { outletIds } = props

  const data = useQuery(
    ['category-outlet-dropdown', outletIds],
    async () => {
      return services.missionOnrequestListCategoryOutlet({ outletIds })
    },
    {
      enabled: Boolean(outletIds.length)
    }
  )

  return data
}

export default useGetListCategoryOutlet
