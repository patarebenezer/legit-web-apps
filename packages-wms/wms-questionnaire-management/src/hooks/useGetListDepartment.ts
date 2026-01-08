import { useQuery } from '@tanstack/react-query'
import * as services from '../services/index'
import { IDepartementType, IResponseListDepartment } from 'src/types'
type Props = {
  setListDepartment: (data: IDepartementType[]) => void
}
const useGetListDepartment = (props: Props) => {
  const { setListDepartment } = props

  const data = useQuery<IResponseListDepartment>(
    ['list-department-outlet'],
    async () => {
      const { data: axiosData } = await services.getListDepartment()
      return axiosData
    },
    {
      onSuccess: data => setListDepartment(data.data)
    }
  )

  return data
}

export default useGetListDepartment
