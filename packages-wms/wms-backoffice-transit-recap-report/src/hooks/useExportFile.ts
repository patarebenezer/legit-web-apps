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

    const response = await services.getExportFile(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useExportFile
