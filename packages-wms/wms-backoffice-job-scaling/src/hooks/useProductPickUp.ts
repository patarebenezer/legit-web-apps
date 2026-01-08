import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsPickProductJobScaling } from 'src/types'

const useProductPickUp = () => {
  const data = useMutation(async (payload: IPropsPickProductJobScaling) => {
    return await services.jobScalingOnRequestProductPickUp(payload)
  })

  return data
}

export default useProductPickUp
