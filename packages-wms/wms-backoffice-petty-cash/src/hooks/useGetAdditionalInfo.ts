import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiResponseListAdditionalInfo } from 'src/types'

type TProps = {
  sites: string
}

const useGetAdditionalInfo = (props: TProps) => {
  const { sites } = props
  const data = useQuery<IApiResponseListAdditionalInfo>(
    ['additional-info-petty-cash', sites],
    async () => {
      const { data: axiosData } = await services.getAdditionalInformation(sites)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetAdditionalInfo
