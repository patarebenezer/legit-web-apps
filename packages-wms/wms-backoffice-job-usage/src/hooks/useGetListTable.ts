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
      createdDateStart: formValues.createdDate[0] ? dayjs(formValues.createdDate[0]).format('YYYY-MM-DD') : undefined,
      createdDateEnd: formValues.createdDate[1] ? dayjs(formValues.createdDate[1]).format('YYYY-MM-DD') : undefined,
      finishDateStart: formValues.finishDate[0] ? dayjs(formValues.finishDate[0]).format('YYYY-MM-DD') : undefined,
      finishDateEnd: formValues.finishDate[1] ? dayjs(formValues.finishDate[1]).format('YYYY-MM-DD') : undefined,
      itemCode: formValues.item?.productCode,
      joNumber: formValues.jobOrderCode as string,
      joStatus: formValues.jobOrderStatus?.value,
      warehouse: formValues.warehouse?.masterWarehouseName,
      sites
    }

    const { data: axiosData } = await services.jobUsageOnRequestGetList(filter)
    return axiosData
  })
  return data
}

export default useGetListTable
