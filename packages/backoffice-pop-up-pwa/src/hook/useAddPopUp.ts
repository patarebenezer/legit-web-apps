import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsPopUpPWA } from '../types'

const useAddPopUp = () => {
  const data = useMutation(async (payload: IPropsPopUpPWA) => {
    return await services.popUpPWAOnRequestAdd(payload)
  })
  return data
}

export default useAddPopUp
