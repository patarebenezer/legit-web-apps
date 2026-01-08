import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IApiDetailReasonResponse } from 'src/types'

interface IProps {
  masterReasonId: string
}

const useGetDetailReason = (props: IProps) => {
  const { masterReasonId } = props

  const data = useQuery<IApiDetailReasonResponse>(
    ['wms-reason-detail', masterReasonId],
    async () => {
      const response = await services.reasonOnRequestDetail(masterReasonId)
      if (!response) return Promise.reject('Error while getting detail reason')
      return response.data
    },
    {
      enabled: Boolean(masterReasonId),
      cacheTime: 0
    }
  )

  return data
}

export default useGetDetailReason
