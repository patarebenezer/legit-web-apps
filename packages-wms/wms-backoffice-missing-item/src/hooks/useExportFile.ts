import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { PaginationState } from '@tanstack/react-table'
import type { IFormValues } from 'src/types'
import type { AxiosError } from 'axios'

type IProps = {
  sites?: string
  pagination: PaginationState
  formValues: IFormValues
}

const useExportFile = () => {
  const data = useMutation<Blob, AxiosError, IProps>(async props => {
    const { formValues, sites } = props
    const filter = {
      code: formValues?.item?.productCode || null,
      name: formValues?.item?.productName || null,
      warehouse: formValues?.warehouse?.masterWarehouseId || null,
      sites
    }

    const response = await services.getExportFile(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useExportFile
