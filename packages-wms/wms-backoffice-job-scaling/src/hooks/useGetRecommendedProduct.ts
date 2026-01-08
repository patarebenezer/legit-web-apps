import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { AxiosError } from 'axios'
import type { IApiRecommendedProductResponse } from 'src/types'

type IProps = {
  jobOrderMasterProductId: string
  isExtra: boolean
}

const useGetRecommendedProduct = () => {
  const data = useMutation<IApiRecommendedProductResponse, AxiosError, IProps>(async (params: IProps) => {
    const { jobOrderMasterProductId, isExtra } = params
    const response = await services.jobScalingOnRequestRecommendedProduct(jobOrderMasterProductId, isExtra)
    if (response?.status !== 200) return Promise.reject('Error while getting recommended product list')
    return response.data
  })

  return data
}

export default useGetRecommendedProduct
