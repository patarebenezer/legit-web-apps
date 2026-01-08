import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddJobResult } from 'src/types'

const useAddJobResult = () => {
  const data = useMutation(async (payload: IPropsAddJobResult) => {
    return await services.jobResultOnRequestAdd(payload)
  })

  return data
}

export default useAddJobResult
