import { useMutation } from '@tanstack/react-query'
import { FormSubmitPRPurchase } from 'src/types'
import * as services from '../../service'

const useDisapprovePR = () => {
  const data = useMutation(async (payload: FormSubmitPRPurchase) => {
    return await services.disapprovePR(payload)
  })
  return data
}

export default useDisapprovePR
