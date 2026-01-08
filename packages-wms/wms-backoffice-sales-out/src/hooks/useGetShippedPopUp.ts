import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseListShipped } from '../types'

interface IProps {
  salesOrderOutId: string
}

const useGetShippedPopUp = (props: IProps) => {
  const { salesOrderOutId } = props
  const data = useMutation<IApiResponseListShipped>(async () => {
    return await services.getShipped(salesOrderOutId)
  })
  return data
}

export default useGetShippedPopUp
