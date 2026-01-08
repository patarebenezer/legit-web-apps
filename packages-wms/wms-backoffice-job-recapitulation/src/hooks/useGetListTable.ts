import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { PaginationState } from '@tanstack/react-table'
import type { IApiResponse, IFormValues, IPropsListJobRecapitulation } from 'src/types'
import dayjs from 'dayjs'

type IProps = {
  pagination: PaginationState
  formValues: IFormValues
  sites?: string
}

const useGetListTable = () => {
  const data = useMutation<IApiResponse, unknown, IProps>(async props => {
    const { pagination, formValues, sites } = props
    const filter: IPropsListJobRecapitulation = {
      orderBy: 'createdAt',
      sortBy: 'desc',
      limit: pagination.pageSize,
      pageIndex: pagination.pageIndex,
      warehouse: formValues?.warehouse?.masterWarehouseName,
      createdDateStart: formValues.createDate[0]
        ? dayjs(formValues.createDate[0]).format('YYYY-MM-DD HH:mm:ss')
        : undefined,
      createdDateEnd: formValues.createDate[0]
        ? dayjs(formValues.createDate[1]).format('YYYY-MM-DD HH:mm:ss')
        : undefined,
      finishDateStart: formValues.finishDate[0]
        ? dayjs(formValues.finishDate[0]).format('YYYY-MM-DD HH:mm:ss')
        : undefined,
      finishDateEnd: formValues.finishDate[0]
        ? dayjs(formValues.finishDate[1]).format('YYYY-MM-DD HH:mm:ss')
        : undefined,
      itemCode: formValues?.item?.productCode,
      itemName: formValues?.item?.productName,
      joNumber: formValues?.jobOrderCode ? formValues?.jobOrderCode.toString() : undefined,
      joStatus: formValues.jobOrderStatus?.id,
      sites
    }

    const { data: axiosData } = await services.jobRecapitulationOnRequestGetList(filter)
    return axiosData
  })
  return data
}

export default useGetListTable
