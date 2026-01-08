import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'
import { PayloadDeleteMoqMinOrder } from 'src/types'

const useActionDeleteMoqMinOrder = () => {
  const data = useMutation(async (payload: PayloadDeleteMoqMinOrder) => {
    return await services.moqMinOrderActionDelete(payload)
  })
  return data
}

export default useActionDeleteMoqMinOrder
