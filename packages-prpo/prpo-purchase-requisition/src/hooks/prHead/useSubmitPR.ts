import { useMutation } from '@tanstack/react-query'
import { FormSubmitPR } from 'src/types'
import * as services from '../../service'

const useSubmitPR = () => {
  const data = useMutation(async (payload: FormSubmitPR) => {
    return await services.submitPR(payload)
  })
  return data
}

export default useSubmitPR
