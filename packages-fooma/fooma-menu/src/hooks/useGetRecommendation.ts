import { useMutation } from '@tanstack/react-query'
import { IPayloadRecommendation } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetRecommendation = () => {
  const data: any = useMutation(['get-recommendation'], (props: IPayloadRecommendation) => {
    return services.getRecommendation(props)
  })

  return data
}

export default useGetRecommendation
