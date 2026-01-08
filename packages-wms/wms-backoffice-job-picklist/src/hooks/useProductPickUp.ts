import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsPickProductJobPickList } from 'src/types'

const useProductPickUp = () => {
  const data = useMutation(async (payload: IPropsPickProductJobPickList) => {
    return await services.jobPickListOnRequestProductPickUp(payload)
  })

  return data
}

export default useProductPickUp
