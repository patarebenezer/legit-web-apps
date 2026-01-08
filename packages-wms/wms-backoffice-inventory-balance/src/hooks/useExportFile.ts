import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { PaginationState } from '@tanstack/react-table'
import type { IFormValues, IPropsListInventoryBalance } from 'src/types'
import type { AxiosError } from 'axios'
import dayjs from 'dayjs'

type IProps = {
  sites?: string
  pagination: PaginationState
  formValues: IFormValues
}

const useExportFile = () => {
  const data = useMutation<Blob, AxiosError, IProps>(async props => {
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

    const response = await services.inventoryBalanceOnRequestExportFile(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useExportFile
