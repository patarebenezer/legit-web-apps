import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'

interface IProps {
  siteCode: string
  startDate: string
  endDate: string
}

const useGetListTable = (props: IProps) => {
  const { siteCode, startDate, endDate } = props

  const data = useQuery<any>(
    ['po-cycle', siteCode, startDate, endDate],
    async () => {
      const filter = {
        site_code: siteCode,
        startdate: startDate,
        enddate: endDate
      }

      const { data: axiosData } =
        startDate !== '' && endDate !== '' ? await services.mdPurchaseOrderCycleGetList(filter) : { data: [] }
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
