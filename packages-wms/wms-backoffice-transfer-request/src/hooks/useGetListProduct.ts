import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { IApiProductResponse, IPropsListProduct } from 'src/types'

const useGetListProduct = (props: IPropsListProduct) => {
  const data = useQuery<IApiProductResponse>(
    ['transfer-request-list-product', props],
    async () => {
      const { data: axiosData } = await services.transferRequestOnrequestGetListProduct(props)
      return axiosData
    },
    { refetchOnWindowFocus: false }
  )

  return data
}

export default useGetListProduct
