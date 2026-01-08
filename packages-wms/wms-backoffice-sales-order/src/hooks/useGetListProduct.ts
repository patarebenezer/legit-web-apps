import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

/* Type Imports */
import type { IApiProductResponse, IPropsParamsProductList } from 'src/types'

const useGetListProduct = (props: IPropsParamsProductList) => {
  const data = useQuery<IApiProductResponse>(
    ['sales-order-list-product', props],
    async () => {
      const { data: axiosData } = await services.getProductList(props)
      return axiosData
    },
    { keepPreviousData: true }
  )

  return data
}

export default useGetListProduct
