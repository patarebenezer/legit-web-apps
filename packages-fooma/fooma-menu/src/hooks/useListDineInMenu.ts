import { useQuery } from '@tanstack/react-query'
import { IPayloadGetListDineInMenu } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useListDineInMenu = (props: IPayloadGetListDineInMenu) => {
  const data = useQuery(
    ['get-list-dinein-menu'],
    () => {
      return services.getListDineInMenu(props)
    },
    { enabled: props.isFetch }
  )

  return data
}

export default useListDineInMenu
