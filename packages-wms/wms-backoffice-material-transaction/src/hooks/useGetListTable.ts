import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { PaginationState } from '@tanstack/react-table'
import type { IApiResponse, IFormValues } from 'src/types'
import dayjs from 'dayjs'

type IProps = {
  sites?: string
  pagination: PaginationState
  formValues: IFormValues
}

const useGetListTable = () => {
  const data = useMutation<IApiResponse, unknown, IProps>(async props => {
    const { pagination, formValues, sites } = props
    const filter = {
      orderBy: 'createdAt',
      sortBy: 'desc',
      limit: pagination.pageSize,
      pageIndex: pagination.pageIndex,
      code: formValues.item?.productCode,
      dateFrom: formValues.date[0] ? dayjs(formValues.date[0]).format('YYYY-MM-DD') : undefined,
      dateTo: formValues.date[1] ? dayjs(formValues.date[1]).format('YYYY-MM-DD') : undefined,
      warehouse: formValues.warehouse?.masterWarehouseId,
      type: formValues.refType?.key,
      sites
    }

    const { data: axiosData } = await services.materialTransactionOnRequestGetList(filter)
    return axiosData
  })
  return data
}

export default useGetListTable
