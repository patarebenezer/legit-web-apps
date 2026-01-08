import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsGetListMenuProcessingTimeRequest, IPropsGetListMenuProcessingTimeResponse } from 'src/types'
import { isEmpty } from 'lodash'

interface IProps {
  eventId: string
  handleSuccess: (data: IPropsGetListMenuProcessingTimeResponse) => void
}

const useGetListMenuProcessingTime = (props: IProps) => {
  const { eventId, handleSuccess } = props

  const data = useQuery(
    ['GET_LIST_MENU_PROCESSING_TIME', eventId],
    async () => {
      const payload: IPropsGetListMenuProcessingTimeRequest = {
        eventId,
        pageSize: null,
        pageIndex: null
      }
      return await services.getListMenuProcessingTime(payload)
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

export default useGetListMenuProcessingTime
