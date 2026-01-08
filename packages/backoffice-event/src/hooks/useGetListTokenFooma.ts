import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsTokenFooma } from 'src/types'

const useGetListTokenFooma = () => {
  const data = useQuery(
    ['get-list-data-token-fooma'],
    async () => {
      const filter: IPropsTokenFooma = {
        status: 'ACTIVE'
      }
      return await services.eventFoomaOnRequestEventToken(filter)
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListTokenFooma
