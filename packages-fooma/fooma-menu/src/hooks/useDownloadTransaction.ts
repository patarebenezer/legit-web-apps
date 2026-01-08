import { useMutation } from '@tanstack/react-query'
import { IPayloadDowloadEbill } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useDownloadTransaction = () => {
  const data: any = useMutation(['get-download-transaction'], (props: IPayloadDowloadEbill) => {
    return services.getDownloadTransaction(props)
  })

  return data
}

export default useDownloadTransaction
