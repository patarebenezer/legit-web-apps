import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiProductListResponse } from 'src/types'

type IProps = {
  transferRequestId: string
  picklistId: string | null
}

const useGetProductList = (props: IProps) => {
  const { transferRequestId, picklistId } = props
  const data = useQuery<IApiProductListResponse>(
    ['transfer-picklist-productlist', transferRequestId, picklistId],
    async () => {
      return await services.productList(transferRequestId, picklistId)
    },
    {
      keepPreviousData: true
    }
  )
  return data
}

export default useGetProductList
