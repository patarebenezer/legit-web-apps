import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPayloadEditNonInventoryItem } from '../types'

type IProps = {
  niiId: string
}

const usePostEditNonInventoryItem = (props: IProps) => {
  const { niiId } = props

  const data = useMutation(async (payload: IPayloadEditNonInventoryItem) => {
    return await services.postPostEditNonInventoryItem(niiId, payload)
  })
  return data
}

export default usePostEditNonInventoryItem
