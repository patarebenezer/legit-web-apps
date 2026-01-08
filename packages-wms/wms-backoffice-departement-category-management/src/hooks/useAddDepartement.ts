import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddEditDepartement } from '../types'

const useAddDepartement = () => {
  const data = useMutation(async (payload: IPropsAddEditDepartement) => {
    return await services.departementOnrequestAdd(payload)
  })
  return data
}

export default useAddDepartement
