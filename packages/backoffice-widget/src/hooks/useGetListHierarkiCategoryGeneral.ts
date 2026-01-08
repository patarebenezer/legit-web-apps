import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  categoryGroups: number
}

const useGetListHierarkiCategoryGeneral = (props: IProps) => {
  const { categoryGroups } = props

  const data = useQuery(['widget-hierarki-category-list-group-category', categoryGroups], async () => {
    return services.widgetOnrequestGetListHierarkiCategoryGeneral({ categoryGroups })
  })
  return data
}

export default useGetListHierarkiCategoryGeneral
