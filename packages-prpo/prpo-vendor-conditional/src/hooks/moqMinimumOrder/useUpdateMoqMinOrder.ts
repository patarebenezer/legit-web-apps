import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'
import { IFormUpdateMoqMinOrder } from 'src/types'

const useActionUpdateMoqMinOrder = () => {
  const data = useMutation(async (payload: IFormUpdateMoqMinOrder) => {
    return await services.moqMinOrderActionUpdate(payload)
  })
  return data
}

export default useActionUpdateMoqMinOrder
