import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

export type Iprops = {
  id: string
}
const useUpdateVariantCategory = (props: Iprops) => {
  const { id } = props
  const data = useMutation(async (payload: any) => {
    return await services.onUpdateMenuTag(payload, id)
  })
  return data
}

export default useUpdateVariantCategory
