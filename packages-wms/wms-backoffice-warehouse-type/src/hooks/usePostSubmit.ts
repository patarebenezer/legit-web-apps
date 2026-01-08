import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IFormInput } from '../types'

const usePostSubmit = () => {
  const data = useMutation(async (payload: IFormInput) => {
    return await services.postSubmitAddWarehousePersona(payload)
  })
  return data
}

export default usePostSubmit
