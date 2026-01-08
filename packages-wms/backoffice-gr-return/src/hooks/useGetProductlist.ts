import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiProductList } from '../types'

interface IProps {
  goodsReceiveId: string
}

const useGetProductlist = (props: IProps) => {
  const { goodsReceiveId } = props

  const data = useQuery<IApiProductList>(
    ['gr-productlist-return', goodsReceiveId],
    async () => {
      const { data: axiosData } = await services.getProductlist(goodsReceiveId)
      return axiosData
    },
    { enabled: Boolean(goodsReceiveId), cacheTime: 0 }
  )

  return data
}

export default useGetProductlist
