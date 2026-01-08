import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsListToken } from 'src/types'

interface IProps {
  globalFilterToken: string
}

const useGetListToken = (props: IProps) => {
  const { globalFilterToken } = props

  const data = useQuery(
    ['get-list-data-token', globalFilterToken],
    async () => {
      const filter: IPropsListToken = {
        search: globalFilterToken
      }
      return await services.eventOnRequestListToken(filter)
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListToken
