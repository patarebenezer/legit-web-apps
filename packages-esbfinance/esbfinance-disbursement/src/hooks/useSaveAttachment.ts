import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListSaveAttachment } from '../types'

const useSaveAttachment = () => {
  const data = useMutation(async (payload: IListSaveAttachment) => {
    return await services.saveAttachment(payload)
  })
  return data
}

export default useSaveAttachment
