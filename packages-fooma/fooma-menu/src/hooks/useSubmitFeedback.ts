import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPayloadSubmitFeedback } from '../types'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */

const useSubmitFeedback = () => {
  const data = useMutation(['submit-feedback'], (payload: IPayloadSubmitFeedback) => {
    return services.submitFeedback(payload)
  })
  return data
}

export default useSubmitFeedback
