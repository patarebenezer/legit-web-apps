import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailPresale = (props: { tokenId: string }) => {
  const { tokenId } = props
  const data = useQuery(
    ['presale-detail', tokenId],
    async () => {
      return await services.presaleOnRequestDetailData({ tokenId })
    },
    {
      refetchOnWindowFocus: false,
      enabled: !!tokenId
    }
  )
  return data
}

export default useGetDetailPresale
