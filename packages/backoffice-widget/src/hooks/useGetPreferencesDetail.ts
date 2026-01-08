import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  widgetId: number
}

const useGetPreferencesDetail = (props: IProps) => {
  const { widgetId } = props

  const data = useQuery(
    ['widget-preferences-detail', widgetId], // format widget-table-data it namaModule-table-listData
    async () => {
      return await services.widgetOnrequestPreferencesDetail(widgetId)
    },
    {
      enabled: widgetId !== -99
    }
  )
  return data
}

export default useGetPreferencesDetail
