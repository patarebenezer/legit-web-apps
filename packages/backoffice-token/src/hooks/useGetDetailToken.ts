import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailToken = (props: { tokenId: string }) => {
  const { tokenId } = props
  const data = useQuery(
    ['token-detail', tokenId],
    async () => {
      return await services.tokenOnRequestDetailData({ tokenId })
    },
    {
      refetchOnWindowFocus: false,
      enabled: Boolean(tokenId)
    }
  )
  return data
}

export default useGetDetailToken
