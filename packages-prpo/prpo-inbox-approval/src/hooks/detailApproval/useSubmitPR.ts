import { useMutation } from '@tanstack/react-query'
import { FormSubmitPRPurchase } from 'src/types'
import * as services from '../../service'

const useSubmitPR = () => {
  const data = useMutation(async (payload: FormSubmitPRPurchase) => {
    return await services.submitPR(payload)
  })
  return data
}

export default useSubmitPR