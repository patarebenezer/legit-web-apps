import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  salesOrderId: string
  salesOrderPickListUserId: string
}

const useEndPickList = (props: IProps) => {
  const { salesOrderId, salesOrderPickListUserId } = props

  const data = useMutation(async () => {
    return await services.putEndPicklist(salesOrderId, salesOrderPickListUserId)
  })

  return data
}

export default useEndPickList
