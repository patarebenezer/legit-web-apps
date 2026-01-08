import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  widgetId: number
  widgetDetailId: number
  id: string
}

const useGetDetailWidgetBundle = (props: IProps) => {
  const { widgetId, widgetDetailId, id } = props

  const data = useQuery(
    ['widget-bundle-detail', widgetId, widgetDetailId, id],
    async () => {
      return await services.widgetBundleOnrequestDetail(widgetId, widgetDetailId, id)
    },
    {
      enabled: Boolean(widgetId && widgetDetailId && id)
    }
  )
  return data
}

export default useGetDetailWidgetBundle
