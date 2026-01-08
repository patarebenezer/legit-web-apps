import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  outletCode: string
  reserVationTime: string
  reservationDate: string
}

const useGetTableAvailable = (props: IProps) => {
  const { outletCode, reserVationTime, reservationDate } = props

  const data = useQuery(
    ['customers-detail-reservation', outletCode, reserVationTime, reservationDate], // format brand-table-data it namaModule-table-listData
    async () => {
      return await services.reservationOnRequestTableAvailable(outletCode, reserVationTime, reservationDate)
    },
    {
      enabled: Boolean(outletCode && reserVationTime && reservationDate)
    }
  )
  return data
}

export default useGetTableAvailable
