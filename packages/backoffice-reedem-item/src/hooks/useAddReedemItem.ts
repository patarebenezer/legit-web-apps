import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsReedem } from 'src/types'

const useAddReedemItem = () => {
  const data = useMutation(async (payload: IPropsReedem) => {
    return await services.reedemOnRequestAddItem(payload)
  })
  return data
}

export default useAddReedemItem
