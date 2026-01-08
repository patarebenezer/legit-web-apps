import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { IApiProductResponse, IPropsSearchProduct } from 'src/types'

const useGetListProduct = (props: IPropsSearchProduct) => {
  const data = useQuery<IApiProductResponse>(
    ['dropdown-item-pricing-list-product', props],
    async () => {
      const filter = {
        orderBy: 'product_name',
        sortBy: 'asc',
        limit: 50,
        pageIndex: 0,
        itemCode: props.code,
        productName: props.name
      }

      const { data: axiosData } = await services.getListProductApiList(filter)
      return axiosData
    },
    { refetchOnWindowFocus: false }
  )

  return data
}

export default useGetListProduct
