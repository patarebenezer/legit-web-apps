import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiUOMResponse } from '../types'

interface IProps {
  productId?: number
}

const useGetListUOM = (props: IProps) => {
  const { productId } = props

  const data = useQuery<IApiUOMResponse>(
    ['misc-out-list-uom', productId],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: 100,
        pageIndex: 0,
        uOMLevel: 'LEVEL1'
      }

      const { data: axiosData } = await services.getItemForUom(filter, productId as number)
      return axiosData
    },
    { enabled: Boolean(productId) }
  )

  return data
}

export default useGetListUOM
