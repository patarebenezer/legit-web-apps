import { useMutation } from '@tanstack/react-query'
import * as services from '../services'
import { IPropsDeleteTask } from 'src/types'

const useDeleteTaskForOutlet = () => {
  const data = useMutation(async (payload: IPropsDeleteTask) => {
    return await services.deleteTaskForOutlet(payload)
  })
  return data
}

export default useDeleteTaskForOutlet
