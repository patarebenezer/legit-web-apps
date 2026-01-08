import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDeletePresale = () => {
  return useMutation(
    async (payload: { tokenId: string | undefined }) => await services.presaleOnRequestDeleteData(payload)
  )
}

export default useDeletePresale
