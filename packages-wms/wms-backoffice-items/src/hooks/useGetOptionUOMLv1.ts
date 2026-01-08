import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetOptionUOMLv1 = (id: any) => {
  const data = useQuery(['dropdown-list-uom-lv1'], async () => await services.getListOptionUOMLv1(id))
  return data
}

export default useGetOptionUOMLv1
