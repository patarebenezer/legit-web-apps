// import { AxiosResponse } from 'axios';
import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useImageUploader = () => {
  const data = useMutation(async (payload: any) => {
    return await services.imageUploader(payload)
  })
  return data
}

export default useImageUploader
