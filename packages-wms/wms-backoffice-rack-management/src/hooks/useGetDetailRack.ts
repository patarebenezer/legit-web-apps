import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

type TParams = {
  rackId: string
}

const useGetDetailRack = () => {
  const data = useMutation(async (params: TParams) => {
    const response = await services.getDetailRack(params.rackId)
    if (!response) return Promise.reject('Error get Data')
    return response
  })

  return data
}

export default useGetDetailRack
