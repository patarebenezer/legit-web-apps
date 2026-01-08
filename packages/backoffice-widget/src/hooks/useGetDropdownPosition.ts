import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  page: string
}

const useGetDropdownPosition = (props: IProps) => {
  const { page } = props

  const data = useQuery(
    ['widget-dropdown-position', page],
    async () => {
      return services.widgetOnrequestGetDropdownPosition(page)
    },
    {
      enabled: page !== ''
    }
  )
  return data
}

export default useGetDropdownPosition
