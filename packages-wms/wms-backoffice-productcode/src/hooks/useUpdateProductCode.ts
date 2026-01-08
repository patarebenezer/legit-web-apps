import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsUpdateProductCode } from '../types'

type IProps = {
  masterProductCodeId: string
}

const useUpdateProductCode = (props: IProps) => {
  const { masterProductCodeId } = props

  const data = useMutation(async (payload: IPropsUpdateProductCode) => {
    return await services.productCodeOnrequestUpdate(payload, masterProductCodeId)
  })
  return data
}

export default useUpdateProductCode
