import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDeletePopUpPWA } from '../types'

const useDeletePopUp = () => {
  const data = useMutation(async (payload: IPropsDeletePopUpPWA) => {
    return await services.popUpOnrequestDelete(payload)
  })
  return data
}

export default useDeletePopUp
