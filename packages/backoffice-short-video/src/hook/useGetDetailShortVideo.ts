import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailShortVideo = (props: { storyId: string }) => {
  const { storyId } = props

  const data = useQuery(
    ['short-video-detail', storyId],
    async () => {
      return await services.shortVideoOnRequestDetail({ storyId })
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDetailShortVideo
