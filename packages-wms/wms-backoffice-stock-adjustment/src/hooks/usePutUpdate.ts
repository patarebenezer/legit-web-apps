import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  inventoryAdjustmentId: string
}

const usePutUpdate = (props: IProps) => {
  const { inventoryAdjustmentId } = props

  const data = useMutation(async () => {
    return await services.putUpdateWithdraw(inventoryAdjustmentId)
  })
  return data
}

export default usePutUpdate
