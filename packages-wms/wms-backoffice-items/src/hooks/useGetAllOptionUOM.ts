import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetAllOptionUOM = (name: string) => {
  const data = useQuery(['dropdown-list-all-uom'], async () => await services.getListAllOptionUOM(name))
  return data
}

export default useGetAllOptionUOM
