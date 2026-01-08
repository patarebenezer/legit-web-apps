import { useMutation } from '@tanstack/react-query'
import * as services from '../services'
import { UpdateTaskForOutletParams } from '../types'

const useUpdateTaskForOutlet = (id: string) => {
  const data = useMutation(async (payload: UpdateTaskForOutletParams) => {
    return await services.updateTaskForOutlet(id, payload)
  })
  return data
}

export default useUpdateTaskForOutlet
