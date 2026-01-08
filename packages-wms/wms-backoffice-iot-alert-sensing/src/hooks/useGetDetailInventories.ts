import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { PaginationState } from '@tanstack/react-table'
import type { IApiResponse, IFormValues } from 'src/types'

type IProps = {
  pagination: PaginationState
  formValues: IFormValues
}

const useGetDetailInventories = () => {
  const data = useMutation<IApiResponse, unknown, IProps>(async props => {
    const { pagination, formValues } = props

    const filter = {
      orderBy: 'createdAt',
      sortBy: 'desc',
      limit: pagination.pageSize,
      pageIndex: pagination.pageIndex,
      masterWarehouseId: formValues?.warehouse?.masterWarehouseId || null,
      masterProductId: formValues?.item?.masterProductId || null,
      locationId: formValues?.location?.warehouseTypeId || null,
      brandCode: formValues?.brand?.brandCode || null,
      brandName: formValues?.brand?.brandName || null
    }
    const { data: axiosData } = await services.getInventoriesStock(filter)
    return axiosData
  })
  return data
}

export default useGetDetailInventories
