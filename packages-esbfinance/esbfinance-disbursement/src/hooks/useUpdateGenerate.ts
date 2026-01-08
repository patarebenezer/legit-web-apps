import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListUpdateGenerate } from '../types'

const useUpdateGenerate = () => {
  const data = useMutation(async (payload: IListUpdateGenerate) => {
    return await services.updateGenerate(payload)
  })
  return data
}

export default useUpdateGenerate
