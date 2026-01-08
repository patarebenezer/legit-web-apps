import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiCheckTransferPicklistResponse } from 'src/types'

type IProps = {
  transferOutId: string
}

const useGetCheckPicklistActive = (props: IProps) => {
  const { transferOutId } = props

  const data = useQuery<IApiCheckTransferPicklistResponse>(
    ['check-picklist-active', transferOutId],
    async () => {
      return await services.getCheckPicklistActive(transferOutId)
    },
    {
      keepPreviousData: true
    }
  )
  return data
}

export default useGetCheckPicklistActive
