import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddMenu } from '../types'

const useAddMenu = () => {
  const data = useMutation(async (payload: IPropsAddMenu) => {
    return await services.onRequestAddMenu(payload)
  })
  return data
}

export default useAddMenu
