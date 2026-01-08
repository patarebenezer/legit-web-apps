import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListUpdateNotes } from '../types'

const useUpdateNotes = () => {
  const data = useMutation(async (payload: IListUpdateNotes) => {
    return await services.updateNotes(payload)
  })
  return data
}

export default useUpdateNotes
