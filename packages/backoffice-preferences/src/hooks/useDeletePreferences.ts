import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDeletePreferences } from '../types'

const useDeletePreferences = () => {
  const data = useMutation(async (payload: IPropsDeletePreferences) => {
    return await services.preferencesOnrequestDelete(payload)
  })
  return data
}

export default useDeletePreferences
