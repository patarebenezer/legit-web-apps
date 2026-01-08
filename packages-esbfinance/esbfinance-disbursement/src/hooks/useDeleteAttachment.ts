import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListDeleteAttachment } from '../types'

const useDeleteAttachment = () => {
  const data = useMutation(['delete-disbursement-attachment'], async (payload: IListDeleteAttachment) => {
    const { data: axiosData } = await services.deleteAttachment(payload)
    return axiosData.result
  })
  return data
}

export default useDeleteAttachment
