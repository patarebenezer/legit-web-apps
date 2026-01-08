import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  transferInhousePickListId: string
}

const useEndPickList = (props: IProps) => {
  const { transferInhousePickListId } = props

  const data = useMutation(async () => {
    return await services.inHouseTransferPicklistOnRequestEndPickList(transferInhousePickListId)
  })

  return data
}

export default useEndPickList
