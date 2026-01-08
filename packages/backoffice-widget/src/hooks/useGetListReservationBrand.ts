import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetListReservationBrand = () => {
  const data = useQuery(['widget-list-reservation-brand'], () => {
    return services.widgetOnrequestGetListReservationBrand()
  })
  return data
}

export default useGetListReservationBrand
