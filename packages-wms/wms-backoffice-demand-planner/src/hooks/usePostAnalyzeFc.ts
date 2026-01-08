import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  id: string
}

const usePostAnalyzeFc = () => {
  const data = useMutation(async (payload: IProps) => {
    const response = await services.postAnalyzeFc(payload.id)
    if (![200, 201].includes(response?.status)) {
      return Promise.reject('An error occurred while creating analyze data')
    }
    return response.data
  })
  return data
}

export default usePostAnalyzeFc
