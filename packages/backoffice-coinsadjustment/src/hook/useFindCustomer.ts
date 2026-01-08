import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
interface IProps {
  search: string
}

const useFindCustomer = (props: IProps) => {
  const { search } = props

  const data = useQuery(
    ['customer-list-table-data', , search],
    async () => {
      const filter = {
        value: search
      }

      const { data: axiosData } = await services.customerListOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useFindCustomer
