import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { PaginationState } from '@tanstack/react-table'
import type { IApiResponse, IFormValues } from 'src/types'
import dayjs from 'dayjs'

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
      transactionDateFrom: formValues?.transactionDate[0]
        ? dayjs(formValues?.transactionDate[0]).format('YYYY-MM-DD')
        : null,
      transactionDateTo: formValues?.transactionDate[1]
        ? dayjs(formValues?.transactionDate[1]).format('YYYY-MM-DD')
        : null,
      code: formValues?.item?.productCode || null,
      name: formValues?.item?.productName || null,
      destination: formValues?.warehouseDestination?.masterWarehouseName || null,
      origin: formValues?.warehouseOrigin?.masterWarehouseName || null,
      document: formValues.document?.document,
      sites
    }
    const { data: axiosData } = await services.getTableList(filter)
    return axiosData
  })
  return data
}

export default useGetListTable
