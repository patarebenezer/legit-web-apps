import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

type TProps = {
  sites: string
}

const useGetListOutletIoT = (props: TProps) => {
  const { sites } = props
  const data = useQuery(
    ['iot-get-list-outlet', sites],
    async () => {
      const response = await services.wmsGetListOutletIot(sites)
      if (![200, 201].includes(response?.status || 0)) {
        return Promise.reject(new Error('Error while fetching iot list outlet'))
      }
      return response.data
    },
    {
      keepPreviousData: true,
      cacheTime: 0
    }
  )

  return data
}
export default useGetListOutletIoT
