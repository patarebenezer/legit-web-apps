import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IRequestAddSpecialPrice } from '../types'

type IProps = {
  id: string
}

const useUpdateSpecialPrice = (props: IProps) => {
  const { id } = props

  const data = useMutation(async (payload: IRequestAddSpecialPrice) => {
    return await services.onRequestUpdateSpecialPrice(payload, id)
  })
  return data
}

export default useUpdateSpecialPrice
