import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  salesOrderId: string
}

const usePutCloseSalesPicklist = (props: IProps) => {
  const { salesOrderId } = props

  const data = useMutation(async () => {
    return await services.putCloseSalesPicklist(salesOrderId)
  })

  return data
}

export default usePutCloseSalesPicklist
