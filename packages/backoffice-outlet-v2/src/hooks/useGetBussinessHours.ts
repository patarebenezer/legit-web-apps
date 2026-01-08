import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsInquireListBusinessHour } from 'src/types'

type IProps = {
  outletId: number
}

const useGetBussinessHours = (props: IProps) => {
  const { outletId } = props
  const payload: IPropsInquireListBusinessHour = {
    outletId,
    pageSize: 0,
    pageIndex: 0
  }

  const data = useQuery(
    ['detail-bussiness-hour', outletId],
    async () => {
      return await services.outletOnrequestBussinessHour(payload)
    },
    {
      enabled: outletId !== -99,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetBussinessHours
