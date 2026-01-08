import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetOptionUOM = (isBase: any) => {
  const data = useQuery(['dropdown-list-uom'], async () => await services.getListOptionUOM(isBase))
  return data
}

export default useGetOptionUOM
