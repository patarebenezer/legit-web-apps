import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  outletId: number
}

const useGetBussinessHours = (props: IProps) => {
  const { outletId } = props

  const data = useQuery(
    ['detail-outlet', outletId],
    async () => {
      return await services.outletOnrequestBussinessHour(outletId)
    },
    {
      enabled: outletId !== -99
    }
  )
  return data
}

export default useGetBussinessHours
