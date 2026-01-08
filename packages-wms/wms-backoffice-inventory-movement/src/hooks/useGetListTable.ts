import * as services from 'src/service'
import dayjs from 'dayjs'
import { useMutation } from '@tanstack/react-query'

import type { PaginationState } from '@tanstack/react-table'
import type { IApiResponse, IFormValues } from 'src/types'

type IProps = {
  pagination: PaginationState
  formValues: IFormValues
  sites?: string
}

const useGetListTable = () => {
  const data = useMutation<IApiResponse, unknown, IProps>(async props => {
    const { pagination, formValues, sites } = props
    const filter = {
      orderBy: 'createdAt',
      sortBy: 'desc',
      limit: pagination.pageSize,
      pageIndex: pagination.pageIndex,
      createdDateStart: formValues.createdDate[0] ? dayjs(formValues.createdDate[0]).format('YYYY-MM-DD') : undefined,
      createdDateEnd: formValues.createdDate[1] ? dayjs(formValues.createdDate[1]).format('YYYY-MM-DD') : undefined,
      itemCode: formValues.item?.productCode,
      warehouseCode: formValues.warehouse?.masterWarehouseCode,
      brand: formValues?.brand?.brandId,
      sites
    }

    const { data: axiosData } = await services.inventoryMovementOnRequestGetList(filter)
    return axiosData
  })
  return data
}

export default useGetListTable
