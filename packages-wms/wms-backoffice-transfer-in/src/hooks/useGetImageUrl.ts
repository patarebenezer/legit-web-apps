import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetImageUrl = () => {
  const data = useMutation(async (id: string) => {
    return await services.transferInOnRequestGetImageUrl(id)
  })

  return data
}

export default useGetImageUrl
