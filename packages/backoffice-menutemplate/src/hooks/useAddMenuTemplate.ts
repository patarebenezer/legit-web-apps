import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { PayloadAddMenuTemplate } from 'src/types'

const useAddMenuTemplate = () => {
  const data = useMutation(async (payload: PayloadAddMenuTemplate) => {
    return await services.onAddMenuTemplate(payload)
  })
  return data
}

export default useAddMenuTemplate
