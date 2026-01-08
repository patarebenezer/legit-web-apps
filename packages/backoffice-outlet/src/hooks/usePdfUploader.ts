import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const usePdfUploader = () => {
  const data = useMutation(async (payload: any) => {
    return await services.pdfUploader(payload)
  })
  return data
}

export default usePdfUploader
