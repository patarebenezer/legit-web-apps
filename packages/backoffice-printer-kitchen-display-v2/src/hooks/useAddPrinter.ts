import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropRequestAddPrinter } from '../types'

const useAddPrinter = () => {
  const data = useMutation(async (payload: IPropRequestAddPrinter) => {
    return await services.onRequestAddPrinter(payload)
  })
  return data
}

export default useAddPrinter
