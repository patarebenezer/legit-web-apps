import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDeleteMenuTemplate = () => {
  const data = useMutation(async (payload: any) => {
    return await services.onDeleteMenuTemplate(payload)
  })
  return data
}

export default useDeleteMenuTemplate
