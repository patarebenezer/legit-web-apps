import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

interface IProps {
  params: string
}

const useGetListHistoryIoT = () => {
  const data = useMutation(
    async (payload: IProps) => {
      return services.wmsGeHistoryIotAlertSensing(payload.params)
      //   if (![200, 201].includes(response?.status || 0)) {
      //     return Promise.reject(new Error('Error while fetching misc in'));
      //   }
      //   return response.data;
    }
    // { enabled: Boolean(props.param) },
  )

  return data
}

export default useGetListHistoryIoT
