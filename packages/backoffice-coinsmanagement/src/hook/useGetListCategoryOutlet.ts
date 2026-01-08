import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListCategoryOutlet = (props: any) => {
  const { outletIds, parentCategoryMenus } = props

  const data = useQuery(
    ['category-outlet-dropdown', outletIds, parentCategoryMenus],
    async () => {
      return services.coinsOnrequestListCategoryOutlet({ outletIds, parentCategoryMenus })
    },
    {
      enabled: Boolean(outletIds.length)
    }
  )

  return data
}

export default useGetListCategoryOutlet
