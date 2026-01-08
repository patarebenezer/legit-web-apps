import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  outletId: number
}

const useGetListTableProduct = (props: IProps) => {
  const { outletId } = props
  const data = useQuery(
    ['list-table-product'],
    () => {
      return services.outletV2OnrequestListTableProduct(outletId)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListTableProduct
