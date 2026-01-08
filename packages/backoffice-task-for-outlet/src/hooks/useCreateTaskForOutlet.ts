import { useMutation } from '@tanstack/react-query'
import * as services from '../services'
import { CreateTaskForOutletParams } from '../types'

const useCreateTaskForOutlet = () => {
  const data = useMutation(async (payload: CreateTaskForOutletParams) => {
    return await services.createTaskForOutlet(payload)
  })
  return data
}

export default useCreateTaskForOutlet
