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
      createdDateStart: formValues?.createdDate[0] ? dayjs(formValues?.createdDate[0]).format('YYYY-MM-DD') : null,
      createdDateEnd: formValues?.createdDate[1] ? dayjs(formValues?.createdDate[1]).format('YYYY-MM-DD') : null,
      etaDateStart: formValues?.etaDate[0] ? dayjs(formValues?.etaDate[0]).format('YYYY-MM-DD') : null,
      etaDateEnd: formValues?.etaDate[1] ? dayjs(formValues?.etaDate[1]).format('YYYY-MM-DD') : null,
      shippingDateStart: formValues?.shippingDate[0] ? dayjs(formValues?.shippingDate[0]).format('YYYY-MM-DD') : null,
      shippingDateEnd: formValues?.shippingDate[1] ? dayjs(formValues?.shippingDate[1]).format('YYYY-MM-DD') : null,
      itemCode: formValues?.item?.productCode || null,
      itemName: formValues?.item?.productName || null,
      soNumber: formValues?.soNumber || null,
      soStatus: formValues?.soStatus?.label || null,
      warehouse: formValues?.warehouse?.masterWarehouseName || null,
      customer: formValues?.customer?.name || null,
      sites
    }
    const { data: axiosData } = await services.getTableList(filter)
    return axiosData
  })
  return data
}

export default useGetListTable
