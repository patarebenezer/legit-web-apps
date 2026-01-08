import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

/* Type Imports */
import type { IPropsProcessMiscOut, TApiProcessMiscOutResponse } from 'src/types'

const useProcessItem = () => {
  const data = useMutation<TApiProcessMiscOutResponse, unknown, IPropsProcessMiscOut>(async params => {
    const response = await services.getProcessItem(params)
    if (!response) return Promise.reject('Error Processing Item')
    return response.data
  })

  return data
}

export default useProcessItem
