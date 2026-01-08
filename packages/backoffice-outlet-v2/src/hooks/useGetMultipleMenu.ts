import { useQuery } from '@tanstack/react-query'
import { IListVariantByOutlet, IPropsListProductByVariant } from '../types'
import * as services from '../service/index'

type IProps = {
  outletID: number
  variantSelected?: IListVariantByOutlet
}

const useGetMultipleMenu = (props: IProps) => {
  const { outletID, variantSelected } = props
  const filter: IPropsListProductByVariant = {
    outletId: Number(outletID),
    pageSize: 1000,
    pageIndex: 0,
    variantCategoryId: variantSelected?.variantCategoryId ?? 0,
    variantId: variantSelected?.variantId ?? 0
  }
  const data = useQuery(
    ['list-table-product-by-outlet', outletID, variantSelected?.variantId, variantSelected?.variantCategoryId],
    async () => {
      return await services.outletV20nRequestListProductByVariant(filter)
    },
    {
      enabled: filter.variantId > 0 && filter.variantCategoryId > 0,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetMultipleMenu
