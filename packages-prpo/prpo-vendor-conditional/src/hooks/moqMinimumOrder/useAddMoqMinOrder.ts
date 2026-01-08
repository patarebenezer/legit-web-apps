import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'
import { IFormAddMoqMinOrder } from 'src/types'

const useActionAddMoqMinOrder = () => {
  const data = useMutation(async (payload: IFormAddMoqMinOrder) => {
    return await services.moqMinOrderActionAdd(payload)
  })
  return data
}

export default useActionAddMoqMinOrder
