import { useMutation } from '@tanstack/react-query'
import { TMutationExpDate, TParamsExpDateProduct } from '../types'
import * as services from '../service/index'

const useGetMutationExpDate = () => {
  const data = useMutation<TMutationExpDate, unknown, TParamsExpDateProduct>(async (props: TParamsExpDateProduct) => {
    const response = await services.getExpDateProduct(props)
    if (!response) return Promise.reject('Error Detail Product')
    return response
  })
  return data
}

export default useGetMutationExpDate
