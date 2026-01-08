import { useMutation } from '@tanstack/react-query'
import { deleteLine } from 'src/types'
import * as services from '../../service'

const useDeleteLine = () => {
  const data = useMutation(async (payload: deleteLine) => {
    return await services.deleteRfqLine(payload)
  })
  return data
}

export default useDeleteLine
