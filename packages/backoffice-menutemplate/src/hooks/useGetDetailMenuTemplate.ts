import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  id: string
}

const useGetDetailMenuTemplate = (props: IProps) => {
  const { id } = props

  const data = useQuery(
    ['get-detail-menu-template'],
    () => {
      const filter = {
        menuTemplateId: id
      }
      return services.onGetDetailMenuTemplate(filter)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDetailMenuTemplate
