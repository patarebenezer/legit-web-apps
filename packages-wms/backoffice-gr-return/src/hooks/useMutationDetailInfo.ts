import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  gRPOReturnId: string
}

const useMutationDetailInfo = () => {
  const data = useMutation(async (props: IProps) => {
    const { gRPOReturnId } = props
    const response = await services.getDetailInformation(gRPOReturnId)
    if (!response) return Promise.reject('Error Detail Product')
    return response
  })
  return data
}

export default useMutationDetailInfo
