import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
interface IProps {
  search: string
}

const useFindMemberByCode = (props: IProps) => {
  const { search } = props

  return useQuery(
    ['find-member-topup', search],
    async () => {
      return await services.tokenOnRequestFindCustomer({ value: search })
    },
    { enabled: search !== '' }
  )
}

export default useFindMemberByCode
