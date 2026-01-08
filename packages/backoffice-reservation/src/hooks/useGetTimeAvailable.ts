import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  outletCode: string
  reservationDate: string
}

const useGetTimeAvailable = (props: IProps) => {
  const { outletCode, reservationDate } = props

  const data = useQuery(
    ['customers-detail-reservation', outletCode, reservationDate], // format brand-table-data it namaModule-table-listData
    async () => {
      return await services.reservationOnRequestTimeAvailable(outletCode, reservationDate)
    },
    {
      enabled: Boolean(outletCode && reservationDate)
    }
  )
  return data
}

export default useGetTimeAvailable
