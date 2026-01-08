import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDetailEvent } from 'src/types'

type IProps = {
  id: string
}

const useGetEventById = (props: IProps) => {
  const { id } = props

  const data = useQuery(
    ['detail-event', id],
    async () => {
      const filter: IPropsDetailEvent = {
        id: id
      }
      return await services.eventOnRequestDetailEvent(filter)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetEventById
