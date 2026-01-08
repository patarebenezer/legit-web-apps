import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  outletId: number
}

const useGetDetailOutlet = (props: IProps) => {
  const { outletId } = props

  const data = useQuery(
    ['detail-outlet', outletId],
    async () => {
      return await services.outletV2OnrequestDetail(outletId)
    },
    {
      enabled: outletId !== -99,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDetailOutlet
