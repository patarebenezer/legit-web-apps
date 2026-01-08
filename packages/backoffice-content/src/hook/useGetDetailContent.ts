import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailContent = (props: { contentId: string }) => {
  const { contentId } = props

  const data = useQuery(
    ['content-detail', contentId],
    async () => {
      return await services.contentOnRequestDetail({ contentId })
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDetailContent
