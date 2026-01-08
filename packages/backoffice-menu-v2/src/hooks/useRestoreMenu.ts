import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useRestoreMenu = () => {
  const data = useMutation(async (payload: string) => {
    return await services.onRequestRestoreMenu(payload)
  })
  return data
}

export default useRestoreMenu
