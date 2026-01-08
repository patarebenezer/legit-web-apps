import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsSubmitProcess } from '../types'

const usePostProcess = () => {
  const data = useMutation(async (payload: IParamsSubmitProcess) => {
    return await services.postProcess(payload)
  })
  return data
}

export default usePostProcess
