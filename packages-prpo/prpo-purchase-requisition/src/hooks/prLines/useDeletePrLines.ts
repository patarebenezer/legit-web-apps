import { useMutation } from '@tanstack/react-query'
import * as services from '../../service/index'
import { FormDeletePayload } from 'src/types'

const useDeletePrLines = () => {
  const data = useMutation(async (payload: FormDeletePayload) => {
    return await services.deletePrLines(payload)
  })
  return data
}

export default useDeletePrLines
