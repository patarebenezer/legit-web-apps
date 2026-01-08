import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

/* Type Imports */
import type { IPropsProcessMiscIn } from 'src/types'

const useProcessItem = () => {
  const data = useMutation(async (params: IPropsProcessMiscIn) => {
    const response = await services.miscInOnRequestProcessItem(params)
    if (!response) return Promise.reject('Error Processing Item')
    return response
  })
  return data
}

export default useProcessItem
