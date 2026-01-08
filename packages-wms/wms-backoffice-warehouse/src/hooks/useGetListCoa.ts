import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { TApiResponseCoa } from '../types'

interface IProps {
  search: string
}

const useGetListCoa = (props: IProps) => {
  const { search } = props

  const data = useQuery<TApiResponseCoa>(
    ['master-warehouse-list-accaunt-coa', search],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: 10,
        pageIndex: 0,
        search
      }

      const { data: axiosData } = await services.getListCoaAccount(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListCoa
