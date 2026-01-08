import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseDetail } from 'src/types'

type IProps = {
  niiId: string
}

const useGetDetailNonInventoryItem = (props: IProps) => {
  const { niiId } = props

  const data = useQuery<IApiResponseDetail>(
    ['non-inventor-item-detail', niiId],
    async () => {
      const { data: axiosData } = await services.getDetailuseGetDetailNonInventoryItem(niiId)
      return axiosData
    },
    {
      enabled: niiId !== '-99',
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailNonInventoryItem
