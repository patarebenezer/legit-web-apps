import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { PaginationState } from '@tanstack/react-table'
import type { IApiResponse, IFormValues, IPropsListInventoryBalance } from 'src/types'
import dayjs from 'dayjs'

type IProps = {
  sites?: string
  pagination: PaginationState
  formValues: IFormValues
}

const useGetListTable = () => {
  const data = useMutation<IApiResponse, unknown, IProps>(async props => {
    const { pagination, formValues, sites } = props
    const filter: IPropsListInventoryBalance = {
      orderBy: 'warehouse',
      sortBy: 'asc',
      limit: pagination.pageSize,
      pageIndex: pagination.pageIndex,
      code: formValues.item?.productCode.toString(),
      name: formValues.item?.productName,
      warehouse: formValues.warehouse?.masterWarehouseId,
      date: formValues?.date ? dayjs(formValues?.date).format('YYYY-MM-DD') : undefined,
      sites
    }

    const { data: axiosData } = await services.inventoryBalanceOnRequestGetList(filter)
    return axiosData
  })
  return data
}

export default useGetListTable
