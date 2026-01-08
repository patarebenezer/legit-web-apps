import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDeleteToken = () => {
  return useMutation(
    async (payload: { tokenId: string | undefined }) => await services.tokenOnRequestDeleteData(payload)
  )
}

export default useDeleteToken
