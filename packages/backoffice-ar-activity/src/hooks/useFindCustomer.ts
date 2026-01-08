import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
interface IProps {
  search: string
}

const useFindMemberByCode = (props: IProps) => {
  const { search } = props

  return useQuery(
    ['find-member', search],
    async () => {
      return await services.arOnRequestFindCustomer({ value: search })
    },
    { enabled: Boolean(search) }
  )
}

export default useFindMemberByCode
