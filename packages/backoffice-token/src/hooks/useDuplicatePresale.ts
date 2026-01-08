import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDuplicatePresale = () => {
  const data = useMutation(async (payload: { id: string }) => {
    return await services.presaleOnRequestDuplicateData(payload)
  })
  return data
}

export default useDuplicatePresale
