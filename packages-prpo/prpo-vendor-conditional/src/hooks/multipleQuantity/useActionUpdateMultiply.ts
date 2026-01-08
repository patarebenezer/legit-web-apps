import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'
import { FormEditMultipleQuantity } from 'src/types'

const useActionUpdateMultiply = () => {
  const data = useMutation(async (payload: FormEditMultipleQuantity) => {
    return await services.multiplyActionUpdate(payload)
  })
  return data
}

export default useActionUpdateMultiply
