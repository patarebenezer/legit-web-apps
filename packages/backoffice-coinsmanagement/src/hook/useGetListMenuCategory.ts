import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListMenuCategory = (props: any) => {
  const { outletIds } = props

  const data = useQuery(
    ['menu-category-dropdown'],
    async () => {
      return await services.coinsOnrequestListMenuCategory({ outletIds })
    },
    {
      enabled: Boolean(outletIds.length)
    }
  )
  return data
}

export default useGetListMenuCategory
