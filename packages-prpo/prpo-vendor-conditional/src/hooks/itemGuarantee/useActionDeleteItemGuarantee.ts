import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'
import { IFormItemGuaranteeDelete } from 'src/types'

const useActionDeleteItemGuarantee = () => {
  const data = useMutation(async (payload: IFormItemGuaranteeDelete) => {
    return await services.itemGuaranteeActionDelete(payload)
  })
  return data
}

export default useActionDeleteItemGuarantee
