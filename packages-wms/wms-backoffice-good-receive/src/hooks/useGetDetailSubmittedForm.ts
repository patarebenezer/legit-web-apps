import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { AxiosError } from 'axios'
import type { IApiSubmittedFormDetailResponse } from 'src/types'

const useGetProductDetail = () => {
  const data = useMutation<IApiSubmittedFormDetailResponse, AxiosError, string>(async gRPOProductId => {
    const response = await services.goodsReceiveOnRequestGetSubmittedFormDetail(gRPOProductId)
    if (response?.status !== 200) return Promise.reject('Error while getting product detail')

    return response.data
  })
  return data
}

export default useGetProductDetail
