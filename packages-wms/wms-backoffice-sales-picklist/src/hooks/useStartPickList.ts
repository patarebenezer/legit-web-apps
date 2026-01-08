import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  salesOrderId: string
}

const useStartPickList = (props: IProps) => {
  const { salesOrderId } = props

  const data = useMutation(async () => {
    return await services.putStartPicklist(salesOrderId)
  })

  return data
}

export default useStartPickList
