import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsNPS } from '../types'

const useAddNPSV2 = () => {
  const data = useMutation(async (payload: IPropsNPS) => {
    return await services.NPSOnRequestAddV2(payload)
  })
  return data
}

export default useAddNPSV2
