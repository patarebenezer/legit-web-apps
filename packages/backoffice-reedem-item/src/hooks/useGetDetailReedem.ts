import { useQuery } from '@tanstack/react-query'
import { IPropsDetailReedemItemID } from 'src/types'
import * as services from '../service/index'

const useGetDetailReedem = (props: IPropsDetailReedemItemID) => {
  const { reedemItemId } = props

  const data = useQuery(
    ['reedem-detail', reedemItemId],
    async () => {
      return await services.reedemOnRequestDetailData({ reedemItemId })
    },
    {
      refetchOnWindowFocus: false,
      enabled: Boolean(reedemItemId)
    }
  )
  return data
}

export default useGetDetailReedem
