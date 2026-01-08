import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsGetListBufferTimeRequest, IPropsGetListBufferTimeResponse } from 'src/types'
import { isEmpty } from 'lodash'

interface IProps {
  eventId: string
  handleSuccess: (data: IPropsGetListBufferTimeResponse) => void
}

const useGetListBufferTime = (props: IProps) => {
  const { eventId, handleSuccess } = props

  const data = useQuery(
    ['GET_LIST_BUFFER_TIME', eventId],
    async () => {
      const payload: IPropsGetListBufferTimeRequest = {
        eventId,
        pageSize: null,
        pageIndex: null
      }
      return await services.getListBufferTime(payload)
    },
    {
      enabled: !isEmpty(eventId),
      refetchOnWindowFocus: false,
      keepPreviousData: true,
      onSuccess: data => handleSuccess(data.data)
    }
  )
  return data
}

export default useGetListBufferTime
