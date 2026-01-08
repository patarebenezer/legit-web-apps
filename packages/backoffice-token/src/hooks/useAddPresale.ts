import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsPresale } from 'src/types'

const useAddPresale = () => {
  const data = useMutation(async (payload: IPropsPresale) => {
    return await services.tokenOnRequestAddPresale(payload)
  })
  return data
}

export default useAddPresale
