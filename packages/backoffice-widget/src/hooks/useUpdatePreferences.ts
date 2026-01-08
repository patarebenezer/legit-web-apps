import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsUpdateWidgetPreferences } from '../types'

const useUpdatePreferences = () => {
  const data = useMutation(async (payload: IPropsUpdateWidgetPreferences) => {
    return await services.widgetOnrequestUpdatePreferences(payload)
  })
  return data
}

export default useUpdatePreferences
