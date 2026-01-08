import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailReturnInResponse } from 'src/types'

type IProps = {
  transferReturnId: string
}

const useGetDetailReturnIn = (props: IProps) => {
  const { transferReturnId } = props

  const data = useQuery<IApiDetailReturnInResponse>(
    ['return-in-detail', transferReturnId], // format brand-table-data it namaModule-table-listData
    async () => {
      const { data: axiosData } = await services.returnInOnRequestGetDetail(transferReturnId)
      return axiosData
    },
    {
      enabled: Boolean(transferReturnId),
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailReturnIn
