import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsBundleWidget } from '../types'

interface IProps {
  widgetId: number
  widgetDetailId: number
  id: string
}

const useUpdateWidgetBundle = (props: IProps) => {
  const { widgetId, widgetDetailId, id } = props
  const data = useMutation(async (payload: IPropsBundleWidget) => {
    return await services.widgetBundleOnrequestUpdate(payload, widgetId, widgetDetailId, id)
  })
  return data
}

export default useUpdateWidgetBundle
