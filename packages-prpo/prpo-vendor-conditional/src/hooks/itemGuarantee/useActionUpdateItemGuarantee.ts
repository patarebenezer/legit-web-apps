import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'
import { IFormItemGuarantee } from 'src/types'

const useActionUpdateItemGuarantee = () => {
  const data = useMutation(async (payload: IFormItemGuarantee) => {
    return await services.itemGuaranteeActionUpdate(payload)
  })
  return data
}

export default useActionUpdateItemGuarantee
