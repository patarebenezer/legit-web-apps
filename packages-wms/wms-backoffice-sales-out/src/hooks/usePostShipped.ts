import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  salesOrderOutId: string
}

const usePostShipped = (props: IProps) => {
  const { salesOrderOutId } = props
  const data = useMutation(async () => {
    return await services.postShipped(salesOrderOutId)
  })
  return data
}

export default usePostShipped
