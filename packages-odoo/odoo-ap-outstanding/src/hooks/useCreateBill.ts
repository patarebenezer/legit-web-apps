import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { bodyParamsCreateBill } from 'src/types'

const useCreatePayment = () => {
  const data = useMutation(async (payload: bodyParamsCreateBill) => {
    const { data: axiosData } = await services.createBill(payload)
    return axiosData
  })
  return data
}

export default useCreatePayment
