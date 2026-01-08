import { useMutation } from '@tanstack/react-query'
import { FormConvertPo } from 'src/types'
import * as services from '../../service'

const useConvertPo = () => {
  const data = useMutation(async (payload: FormConvertPo) => {
    return await services.convertPo(payload)
  })
  return data
}

export default useConvertPo
