import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  jobPickListId: string
}

const useCloseJobPickList = (params: IProps) => {
  const { jobPickListId } = params

  const data = useMutation(async () => {
    return await services.jobPickListOnRequestClose(jobPickListId)
  })

  return data
}

export default useCloseJobPickList
