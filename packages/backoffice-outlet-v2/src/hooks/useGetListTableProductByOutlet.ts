import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListProductByOutlet, IPropsListProductByOutlet } from '../types'

type IProps = {
  outletID: number
  onSuccess: (data: IListProductByOutlet[]) => void
}

const useGetListTableProductByOutlet = (props: IProps) => {
  const { outletID, onSuccess } = props
  const data = useQuery(
    ['list-table-product-by-outlet', outletID],
    async () => {
      const filter: IPropsListProductByOutlet = {
        outletId: Number(outletID),
        pageSize: 1000,
        pageIndex: 0
      }
      return await services.outletV2OnRequestListProductByOutlet(filter)
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      onSuccess: data => onSuccess(data.data.data)
    }
  )
  return data
}

export default useGetListTableProductByOutlet
