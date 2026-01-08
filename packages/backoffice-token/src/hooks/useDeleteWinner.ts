import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDeleteWinner = () => {
  return useMutation(
    async (payload: { winnerId: string | undefined }) => await services.winnerOnRequestDeleteData(payload)
  )
}

export default useDeleteWinner
