import { useMutation } from '@tanstack/react-query'
import { IApiProductListMutation } from '../types'
import * as services from '../service/index'

interface IProps {
  goodsReceiveId: string
}

const useGetMutationProductlist = () => {
  const data = useMutation<IApiProductListMutation, unknown, IProps>(async (props: IProps) => {
    const { goodsReceiveId } = props
    const response = await services.getProductlist(goodsReceiveId)
    if (!response) return Promise.reject('Error Fetch ProductList')
    return response
  })
  return data
}

export default useGetMutationProductlist
