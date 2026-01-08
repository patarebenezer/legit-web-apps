import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

type IProps = {
  voucherID: string
}

export const useListTable = (props: IProps) => {
  const data = useMutation(async (payload: IPropsExportFile) => {
    return props.voucherID
      ? await services.voucherOnrequestExportListHistory(props.voucherID, payload)
      : await services.voucherOnrequestExportListVoucher(payload)
  })
  return data
}

export const useVoucherCode = () => {
  return useMutation(async (payload: IPropsExportFile) => {
    const { voucherID, exportType, limit, orderBy, sortBy, pageIndex, search } = payload

    return await services.voucherOnrequestExportVoucherCode(voucherID, {
      exportType,
      limit,
      orderBy,
      pageIndex,
      search,
      sortBy
    })
  })
}
