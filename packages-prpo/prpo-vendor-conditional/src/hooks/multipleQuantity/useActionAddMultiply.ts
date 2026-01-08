import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'
import { FormAddMultipleQuantity } from 'src/types'

const useActionAddMultiply = () => {
  const data = useMutation(async (payload: FormAddMultipleQuantity) => {
    return await services.multiplyActionCreate(payload)
  })
  return data
}

export default useActionAddMultiply
