import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsGenerate } from 'src/types'

const useGetGenerateV2 = () => {
  const data = useMutation(async (params: IPropsGenerate) => {
    return await services.getGenerateV2(params)
  })
  return data
}

export default useGetGenerateV2
