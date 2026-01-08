import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

import { IPayloadCreateSession } from '../types'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useCreateSession = () => {
  const data = useMutation((props: IPayloadCreateSession) => {
    return services.requestCreateSession(props)
  })

  return data
}

export default useCreateSession
