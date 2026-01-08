import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsBundleWidget } from '../types'

interface IProps {
  widgetId: number
  widgetDetailId: number
}

const useAddWidgetBundle = (props: IProps) => {
  const { widgetId, widgetDetailId } = props
  const data = useMutation(async (payload: IPropsBundleWidget) => {
    return await services.widgetBundleOnrequestAdd(payload, widgetId, widgetDetailId)
  })
  return data
}

export default useAddWidgetBundle
