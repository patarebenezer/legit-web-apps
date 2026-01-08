import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetAllFeedbackTag = () => {
  return useMutation(['get-all-feedback-tag'], () => {
    return services.getAllFeedbackTag()
  })
}

export default useGetAllFeedbackTag
