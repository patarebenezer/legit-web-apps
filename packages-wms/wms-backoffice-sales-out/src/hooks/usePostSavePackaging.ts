import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsSavePackaing } from '../types'

type IProps = {
  salesOrderOutId: string
}

const usePostSavePackaging = (props: IProps) => {
  const { salesOrderOutId } = props

  const data = useMutation(async (params: IParamsSavePackaing) => {
    return await services.postSaveTotalPackage(salesOrderOutId, params)
  })
  return data
}

export default usePostSavePackaging
