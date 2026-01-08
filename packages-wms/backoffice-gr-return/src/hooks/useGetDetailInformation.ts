import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { TApiDetailInformation } from '../types'

interface IProps {
  gRPOReturnId: string
}

const useGetDetailInformation = (props: IProps) => {
  const { gRPOReturnId } = props

  const data = useQuery<TApiDetailInformation>(
    ['gr-detailinformation-return', gRPOReturnId],
    async () => {
      const { data: axiosData } = await services.getDetailInformation(gRPOReturnId)
      return axiosData
    },
    { enabled: Boolean(gRPOReturnId), cacheTime: 0 }
  )

  return data
}

export default useGetDetailInformation
