import { useMutation } from '@tanstack/react-query'
import { IPayloadGetListDineInMenu } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useDineInMenu = () => {
  const data = useMutation(['get-dinein-menu'], (props: IPayloadGetListDineInMenu) => {
    return services.getListDineInMenu(props)
  })

  return data
}

export default useDineInMenu
