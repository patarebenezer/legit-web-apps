import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IPropsDownloadPromotion } from 'src/types'

const useGetDownloadPromotion = () => {
  const data = useMutation(async (params: IPropsDownloadPromotion) => {
    const response = await services.getDownloadPromotion(params)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useGetDownloadPromotion
