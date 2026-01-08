import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailMiscOutResponse } from 'src/types'

interface IProps {
  miscOutId: string
}

const useGetDetailMiscOut = (props: IProps) => {
  const { miscOutId } = props

  const data = useQuery<IApiDetailMiscOutResponse>(
    ['misc-out-detail', miscOutId],
    async () => {
      const { data: axiosData } = await services.getMiscOutDetail(miscOutId)
      return axiosData
    },
    {
      enabled: Boolean(miscOutId),
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailMiscOut
