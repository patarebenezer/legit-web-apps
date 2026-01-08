import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  transferInhouseRequestId: string
}

const useStartPickList = (props: IProps) => {
  const { transferInhouseRequestId } = props

  const data = useMutation(async () => {
    return await services.inHouseTransferPicklistOnRequestStartPickList(transferInhouseRequestId)
  })

  return data
}

export default useStartPickList
