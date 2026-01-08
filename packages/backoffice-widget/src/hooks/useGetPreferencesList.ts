import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  widgetId: number
}

const useGetPreferencesList = (props: IProps) => {
  const { widgetId } = props

  const data = useQuery(
    ['widget-preferences-list', widgetId], // format widget-table-data it namaModule-table-listData
    async () => {
      return await services.widgetOnrequestPreferencesList(widgetId)
    },
    {
      enabled: widgetId !== -99
    }
  )
  return data
}

export default useGetPreferencesList
