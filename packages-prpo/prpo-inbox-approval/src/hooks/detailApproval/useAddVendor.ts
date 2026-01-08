import { useMutation } from '@tanstack/react-query'
import { FormAddPrHeadLine } from 'src/types'
import * as services from '../../service'

const useAddVendor = () => {
  const data = useMutation(async (payload: FormAddPrHeadLine) => {
    return await services.addPrHeadLines(payload)
  })
  return data
}

export default useAddVendor
