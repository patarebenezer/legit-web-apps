import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsPickProductInHouseTransferPickList } from 'src/types'

type IProps = {
  transferInhousePickListId: string
}

const useProductPickUp = (props: IProps) => {
  const { transferInhousePickListId } = props

  const data = useMutation(async (payload: IPropsPickProductInHouseTransferPickList) => {
    return await services.inHouseTransferPicklistOnRequestProductPickUp(transferInhousePickListId, payload)
  })

  return data
}

export default useProductPickUp
