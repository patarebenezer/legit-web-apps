import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'
import orderBy from 'lodash/orderBy'

import type { IApiGetPromotionResponse, IPropsGetPromotion } from 'src/types'

const useGetPromotion = () => {
  const data = useMutation<IApiGetPromotionResponse, unknown, IPropsGetPromotion>(async params => {
    const response = await services.demandPlannerOnRequestGetPromotion(params)
    if (![200, 201].includes(response?.status)) {
      return Promise.reject('An error occurred while fetching promotions')
    }
    return {
      data: orderBy(response.data.data, [o => o.promo_name.toLowerCase()])
    }
  })
  return data
}

export default useGetPromotion
