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
    const { formValues, sites } = props
    const filter = {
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

    const response = await services.getExportFile(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useExportFile
