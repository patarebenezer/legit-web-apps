import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { PaginationState } from '@tanstack/react-table'
import type { IFormValues } from 'src/types'
import type { AxiosError } from 'axios'

type IProps = {
  pagination: PaginationState
  formValues: IFormValues
}

const useExportFile = () => {
  const data = useMutation<Blob, AxiosError, IProps>(async props => {
    const { formValues } = props
    const filter = {
      masterWarehouseId: formValues?.warehouse?.masterWarehouseId || null,
      masterProductId: formValues?.item?.masterProductId || null,
      locationId: formValues?.location?.warehouseTypeId || null,
      brandCode: formValues?.brand?.brandCode || null,
      brandName: formValues?.brand?.brandName || null
    }

    const response = await services.getExportFile(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useExportFile
