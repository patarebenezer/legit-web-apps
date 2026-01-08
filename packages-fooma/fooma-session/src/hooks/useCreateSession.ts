import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

import { IPayloadCreateSession } from '../types'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useCreateSession = (props: IPayloadCreateSession) => {
  const data = useQuery(
    ['post-create-session'],
    () => {
      return services.requestCreateSession(props)
    },
    {
      enabled: props.isFetching
    }
  )

  return data
}

export default useCreateSession
