import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDeleteWidgetBundle } from '../types'

const useDeleteWidgetBundle = () => {
  const data = useMutation(async (payload: IPropsDeleteWidgetBundle) => {
    return await services.widgetBundleOnrequestDelete(payload)
  })
  return data
}

export default useDeleteWidgetBundle
