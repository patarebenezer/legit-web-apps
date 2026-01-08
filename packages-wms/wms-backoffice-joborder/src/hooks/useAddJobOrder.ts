/* Third Party Imports */
import * as services from 'src/service'
import { useMutation } from '@tanstack/react-query'

/* Type Imports */
import { IPropsAddJobOrder } from 'src/types'

const useAddJobOrder = () => {
  const data = useMutation(async (payload: IPropsAddJobOrder) => {
    return await services.jobOrderOnRequestAdd(payload)
  })
  return data
}

export default useAddJobOrder
