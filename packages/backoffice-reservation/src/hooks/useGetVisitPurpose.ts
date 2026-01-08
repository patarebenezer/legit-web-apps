import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  outletCode: string
}

const useGetVisitPurpose = (props: IProps) => {
  const { outletCode } = props

  const data = useQuery(
    ['visit-purpose-list', outletCode], // format brand-table-data it namaModule-table-listData
    async () => {
      return await services.reservationOnRequestVisitPurpose(outletCode)
    },
    {
      enabled: Boolean(outletCode)
    }
  )
  return data
}

export default useGetVisitPurpose
