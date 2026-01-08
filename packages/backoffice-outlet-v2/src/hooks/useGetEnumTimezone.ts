import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsEnumTimezone } from 'src/types'

const useGetEnumTimezone = () => {
  const data = useQuery(
    ['timezone'],
    async () => {
      const { data: axiosData } = await services.getEnumTimeZone()
      return axiosData as IPropsEnumTimezone
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetEnumTimezone
