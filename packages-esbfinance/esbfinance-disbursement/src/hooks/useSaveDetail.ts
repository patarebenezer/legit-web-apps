import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListSaveDetail } from '../types'

const useSaveDetail = () => {
  const data = useMutation(async (payload: IListSaveDetail[]) => {
    return await services.saveDetail(payload)
  })
  return data
}

export default useSaveDetail
