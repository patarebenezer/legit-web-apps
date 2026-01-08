import * as services from 'src/service'
import orderBy from 'lodash/orderBy'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import type { IApiGetListRefTypeResponse } from 'src/types'

const useGetListRefType = () => {
  const data = useQuery<IApiGetListRefTypeResponse>(['material-transaction-list-ref-type'], async () => {
    const response = await services.materialTransactionOnRequestGetListRefType()
    return {
      data: orderBy(response.data.data, [o => o.val.toLowerCase()])
    }
  })

  return data
}

export default useGetListRefType
