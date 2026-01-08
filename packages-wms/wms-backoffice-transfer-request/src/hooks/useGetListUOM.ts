import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiUOMResponse } from '../types'

interface IProps {
  productId: number
}

const useGetListUOM = (props: IProps) => {
  const { productId } = props

  const data = useQuery<IApiUOMResponse>(
    ['transfer-request-list-uom', productId],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'asc',
        limit: 100,
        pageIndex: 0,
        uOMLevel: 'ALL',
        isTransferUOM: true
      }

      const { data: axiosData } = await services.transferRequestOnrequestGetListUOM(filter, productId)
      return axiosData
    },
    { enabled: Boolean(productId) }
  )

  return data
}

export default useGetListUOM
