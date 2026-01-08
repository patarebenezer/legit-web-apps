import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { PaginationState } from '@tanstack/react-table'
import type { IApiResponse, IFormValues } from 'src/types'
import dayjs from 'dayjs'

type IProps = {
  pagination: PaginationState
  formValues: IFormValues
}

const useGetListTable = () => {
  const data = useMutation<IApiResponse, unknown, IProps>(async props => {
    const { pagination, formValues } = props

    const filter = {
      orderBy: 'createdAt',
      sortBy: 'desc',
      limit: pagination.pageSize,
      pageIndex: pagination.pageIndex,
      createDateFrom: formValues?.createdDate[0] ? dayjs(formValues?.createdDate[0]).format('YYYY-MM-DD') : null,
      createDateTo: formValues?.createdDate[1] ? dayjs(formValues?.createdDate[1]).format('YYYY-MM-DD') : null,
      deliveryFrom: formValues?.deliveryDate[0] ? dayjs(formValues?.deliveryDate[0]).format('YYYY-MM-DD') : null,
      deliveryTo: formValues?.deliveryDate[1] ? dayjs(formValues?.deliveryDate[1]).format('YYYY-MM-DD') : null,
      transferRequestStatus: formValues?.trStatus?.value || null,
      transferOutStatus: formValues?.toStatus?.value || null,
      code: formValues?.item?.productCode || null,
      name: formValues?.item?.productName || null,
      transferOutCode: formValues?.toNumber || null,
      transferRequestCode: formValues?.trNumber || null,
      destination: formValues?.warehouseDestination?.masterWarehouseId || null,
      origin: formValues?.warehouseOrigin?.masterWarehouseId || null
    }
    const { data: axiosData } = await services.getTableList(filter)
    return axiosData
  })
  return data
}

export default useGetListTable
