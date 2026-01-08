import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { PaginationState } from '@tanstack/react-table'
import type { IFormValues } from 'src/types'
import type { AxiosError } from 'axios'
import dayjs from 'dayjs'

type IProps = {
  pagination: PaginationState
  formValues: IFormValues
  sites?: string
}

const useExportFile = () => {
  const data = useMutation<Blob, AxiosError, IProps>(async props => {
    const { pagination, formValues, sites } = props
    const filter = {
      orderBy: 'createdAt',
      sortBy: 'desc',
      limit: pagination.pageSize,
      pageIndex: pagination.pageIndex,
      createdDateStart: formValues.createdDate?.[0] ? dayjs(formValues.createdDate[0]).format('YYYY-MM-DD') : undefined,
      createdDateEnd: formValues.createdDate?.[1] ? dayjs(formValues.createdDate[1]).format('YYYY-MM-DD') : undefined,
      itemCode: formValues.item?.productCode,
      itemName: formValues.item?.productName,
      warehouseCode: formValues.warehouse?.masterWarehouseCode,
      warehouseName: formValues.warehouse?.masterWarehouseName,
      brand: formValues?.brand?.brandId,
      sites
    }

    const response = await services.inventoryMovementOnRequestExportFile(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useExportFile
