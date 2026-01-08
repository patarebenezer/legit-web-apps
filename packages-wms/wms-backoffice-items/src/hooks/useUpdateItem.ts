import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  itemId: string
}

const useUpdateItem = (props: IProps) => {
  const { itemId } = props

  const data = useMutation(async (payload: any) => {
    return await services.itemsOnrequestUpdate(payload, itemId)
  })
  return data
}

export default useUpdateItem
