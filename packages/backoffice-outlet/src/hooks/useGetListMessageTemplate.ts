import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  outletId: number
}

const useGetListMessageTemplate = (props: IProps) => {
  const { outletId } = props

  const data = useQuery(['list-message-template'], () => {
    return services.outletOnrequestListMessageTemplate(outletId)
  })
  return data
}

export default useGetListMessageTemplate
