import { useMutation } from '@tanstack/react-query'
import { IPropsStartOrEndJobPickList } from 'src/types'
import * as services from '../service/index'

type IProps = {
  jobPickListId: string
}

const useStartEndJobPickList = (params: IProps) => {
  const { jobPickListId } = params

  const data = useMutation(async (payload: IPropsStartOrEndJobPickList) => {
    return await services.jobPickListOnRequestStartOrEnd(jobPickListId, payload)
  })

  return data
}

export default useStartEndJobPickList
