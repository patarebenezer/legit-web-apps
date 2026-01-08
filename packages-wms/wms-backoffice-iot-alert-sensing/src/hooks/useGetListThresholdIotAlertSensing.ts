import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListThresholdIotAlertSensing = () => {
  const data = useQuery(
    ['list-thereshold-iot-alert-sensing'],
    async () => {
      const response = await services.wmsGetListTresholdIotAlertSensing()
      if (![200, 201].includes(response?.status || 0)) {
        return Promise.reject(new Error('Error while fetching sales order return detail'))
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
export default useGetListThresholdIotAlertSensing
