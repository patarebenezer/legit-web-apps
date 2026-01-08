import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  menuCategoryId: string
}

const useGetMenuCategoryById = (props: IProps) => {
  const { menuCategoryId } = props

  const data = useQuery(
    [menuCategoryId],
    async () => {
      const filter = {
        id: menuCategoryId
      }

      const { data: axiosData } = await services.onGetListMenuCategotyById(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetMenuCategoryById
