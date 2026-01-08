import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { PaginationState } from '@tanstack/react-table'
import type { IApiResponse, IFormValues } from 'src/types'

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
      code: formValues?.item?.productCode || null,
      name: formValues?.item?.productName || null,
      warehouse: formValues?.warehouse?.masterWarehouseId || null,
      sites
    }
    const { data: axiosData } = await services.getTableList(filter)
    return axiosData
  })
  return data
}

export default useGetListTable
