import { useQuery } from '@tanstack/react-query'
import { IRequestListOutletbyMenuTemplate } from 'src/types'
import * as services from '../service/index'

interface IProps {
  menuTemplateId: string
}

const useGetListOutletbyMenuTemplate = (props: IProps) => {
  const payload: IRequestListOutletbyMenuTemplate = {
    pageIndex: 0,
    pageSize: 100
  }
  const data = useQuery(
    ['list-outlet-by-menu-template'],
    () => {
      return services.onRequestListOutletbyMenuTemplate(props.menuTemplateId, payload)
    },
    {
      refetchOnWindowFocus: false,
      enabled: false
    }
  )
  return data
}

export default useGetListOutletbyMenuTemplate
