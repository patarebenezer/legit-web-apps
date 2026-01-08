import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  widgetId: number
}

const useGetDetailWidget = (props: IProps) => {
  const { widgetId } = props

  const data = useQuery(
    ['widget-detail-widget', widgetId], // format widget-table-data it namaModule-table-listData
    async () => {
      return await services.widgetOnrequestDetailWidgetGroup(widgetId)
    },
    {
      enabled: widgetId !== -99
    },
    { refetchOnWindowFocus: false }
  )
  return data
}

export default useGetDetailWidget
