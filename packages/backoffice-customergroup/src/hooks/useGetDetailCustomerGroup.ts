import { useQuery } from '@tanstack/react-query'
import { IPropsDetailGroup } from 'src/types'
import * as services from '../service/index'

const useGetDetailCoin = (props: IPropsDetailGroup) => {
  const { groupID } = props

  const data = useQuery(
    ['group-detail', groupID],
    async () => {
      return await services.customerGroupOnrequestGetDetail({ groupID })
    },
    {
      enabled: groupID !== '-99',
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDetailCoin
