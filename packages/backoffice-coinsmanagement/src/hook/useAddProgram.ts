import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddProgram } from '../types'

const useAddProgram = () => {
  const data = useMutation(async (payload: IPropsAddProgram) => {
    return await services.coinsOnrequestAdd(payload)
  })
  return data
}

export default useAddProgram
