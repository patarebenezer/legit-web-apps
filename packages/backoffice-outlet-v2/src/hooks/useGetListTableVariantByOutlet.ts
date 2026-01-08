import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListVariantByOutlet, IPropsListVariantByOutlet } from '../types'

type IProps = {
  outletID: number
  onSuccess: (data: IListVariantByOutlet[]) => void
}

const useGetListTableVariantByOutlet = (props: IProps) => {
  const { outletID, onSuccess } = props
  const data = useQuery(
    ['list-table-variant-by-outlet', outletID],
    async () => {
      const filter: IPropsListVariantByOutlet = {
        outletId: Number(outletID),
        pageSize: 1000,
        pageIndex: 0
      }
      return await services.outletV20nRequestListVariantByOutlet(filter)
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      onSuccess: data => onSuccess(data.data.data)
    }
  )
  return data
}

export default useGetListTableVariantByOutlet
