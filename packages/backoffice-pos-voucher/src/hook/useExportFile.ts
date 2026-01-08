import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

type IProps = {
  id: string
}

export const useListTable = (props: IProps) => {
  const data = useMutation(async (payload: IPropsExportFile) => {
    return await services.posVoucherOnrequestExportListHistory(props.id, payload)
  })
  return data
}

export const useVoucherCode = () => {
  return useMutation(async (payload: IPropsExportFile) => {
    const { id, exportType } = payload

    return await services.posVoucherOnrequestExportVoucherCode(id, {
      exportType
    })
  })
}
