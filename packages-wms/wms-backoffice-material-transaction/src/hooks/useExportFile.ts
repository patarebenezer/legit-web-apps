import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IFormValues } from 'src/types'
import type { AxiosError } from 'axios'
import dayjs from 'dayjs'

type IProps = {
  sites?: string
  formValues?: IFormValues
}

const useExportFile = () => {
  const data = useMutation<Blob, AxiosError, IProps>(async props => {
    const { formValues, sites } = props
    const filter = {
      code: formValues?.item?.productCode,
      name: formValues?.item?.productName,
      dateFrom: formValues?.date?.[0] ? dayjs(formValues.date[0]).format('YYYY-MM-DD') : undefined,
      dateTo: formValues?.date?.[1] ? dayjs(formValues.date[1]).format('YYYY-MM-DD') : undefined,
      warehouse: formValues?.warehouse?.masterWarehouseId,
      type: formValues?.refType?.key,
      sites
    }

    const response = await services.materialTransactionOnRequestExportFile(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useExportFile
