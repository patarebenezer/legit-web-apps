import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { AxiosError } from 'axios'

const useUploadPromotionFile = () => {
  const data = useMutation<Blob, AxiosError, File>(async (param: File) => {
    const response = await services.demandPlannerOnRequestUploadPromotionFile(param)
    if (response?.status === 200) {
      return Promise.reject({ isFormatError: true, errorFile: response.data })
    }
    return response.data
  })
  return data
}

export default useUploadPromotionFile
