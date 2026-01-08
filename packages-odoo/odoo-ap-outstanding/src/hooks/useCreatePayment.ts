import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { bodyDataPayment } from 'src/types'

const useCreatePayment = () => {
  const data = useMutation(async (payload: bodyDataPayment) => {
    const { data: axiosData } = await services.createPayment(payload)
    return axiosData
  })
  return data
}

export default useCreatePayment
