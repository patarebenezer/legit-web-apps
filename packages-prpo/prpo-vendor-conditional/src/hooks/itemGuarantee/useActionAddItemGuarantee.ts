import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'
import { IFormItemGuarantee } from 'src/types'

const useActionAddItemGuarantee = () => {
  const data = useMutation(async (payload: IFormItemGuarantee) => {
    return await services.itemGuaranteeActionAdd(payload)
  })
  return data
}

export default useActionAddItemGuarantee
