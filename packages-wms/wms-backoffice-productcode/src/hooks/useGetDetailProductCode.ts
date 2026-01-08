import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

import { TApiResponseDetail } from 'src/types'

type IProps = {
  masterProductCodeId: string
}

const useGetDetailProductCode = (props: IProps) => {
  const { masterProductCodeId } = props

  const data = useQuery<TApiResponseDetail>(
    ['product-code-detail', masterProductCodeId],
    async () => {
      return await services.productCodeOnrequestDetail(masterProductCodeId)
    },
    {
      enabled: masterProductCodeId !== '-99',
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailProductCode
