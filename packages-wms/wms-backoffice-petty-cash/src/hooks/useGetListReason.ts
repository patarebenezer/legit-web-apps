import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'
import { IApiReasonResponse } from 'src/types'

interface IProps {
  search: string
}

const useGetListReason = (props: IProps) => {
  const { search } = props
  const data = useQuery<IApiReasonResponse>(['petty-cash-list-reason'], async () => {
    const response = await services.getReasonList(search)
    if (!response) return Promise.reject('Error While Getting Reasons')
    return response.data
  })

  return data
}

export default useGetListReason
