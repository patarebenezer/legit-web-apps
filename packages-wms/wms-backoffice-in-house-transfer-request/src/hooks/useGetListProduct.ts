import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

/* Type Imports */
import type { IApiProductResponse, IPopsSearchProduct } from 'src/types'

const useGetListProduct = (props: IPopsSearchProduct) => {
  const data = useQuery<IApiProductResponse>(
    ['transfer-request-list-product', props],
    async () => {
      const { data: axiosData } = await services.inHouseTransferRequestOnrequestGetListProduct(props)
      return axiosData
    },
    { refetchOnWindowFocus: false }
  )

  return data
}

export default useGetListProduct
