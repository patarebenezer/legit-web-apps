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
      createDateFrom: formValues?.createdDate[0] ? dayjs(formValues?.createdDate[0]).format('YYYY-MM-DD') : null,
      createDateTo: formValues?.createdDate[1] ? dayjs(formValues?.createdDate[1]).format('YYYY-MM-DD') : null,
      etaDateFrom: formValues?.etaDate[0] ? dayjs(formValues?.etaDate[0]).format('YYYY-MM-DD') : null,
      etaDateTo: formValues?.etaDate[1] ? dayjs(formValues?.etaDate[1]).format('YYYY-MM-DD') : null,
      grDateFrom: formValues?.grDate[0] ? dayjs(formValues?.grDate[0]).format('YYYY-MM-DD') : null,
      grDateTo: formValues?.grDate[1] ? dayjs(formValues?.grDate[1]).format('YYYY-MM-DD') : null,
      grStatus: formValues?.grStatus?.key || null,
      poStatus: formValues?.poStatus?.key || null,
      prStatus: formValues?.prStatus?.key || null,
      code: formValues?.item?.productCode || null,
      name: formValues?.item?.productName || null,
      poNumber: formValues?.poNumber || null,
      prNumber: formValues?.prNumber || null,
      grNumber: formValues?.grNumber || null,
      warehouse: formValues?.warehouse?.masterWarehouseId || null,
      sites
    }
    const { data: axiosData } = await services.getTableList(filter)
    return axiosData
  })
  return data
}

export default useGetListTable
