import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsPickProduct } from 'src/types'

type IProps = {
  salesOrderPickListUserId: string
}

const useProductPickUp = (props: IProps) => {
  const { salesOrderPickListUserId } = props

  const data = useMutation(async (payload: IPropsPickProduct) => {
    return await services.postPickUpProduct(salesOrderPickListUserId, payload)
  })

  return data
}

export default useProductPickUp
