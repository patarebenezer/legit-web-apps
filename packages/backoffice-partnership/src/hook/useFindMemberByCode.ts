import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
interface IProps {
  search: string
}

const useFindMemberByCode = (props: IProps) => {
  const { search } = props

  const data = useQuery(
    ['find-member', search],
    async () => await services.partnershipOnrequestAutoFillMember({ value: search })
  )
  return data
}

export default useFindMemberByCode
