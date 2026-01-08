import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsGetPopUp } from '../types'

const useGetPopUp = () => {
  const data = useMutation(['get-pop-up'], (params: IParamsGetPopUp) => {
    return services.getPopUp(params)
  })
  return data
}

export default useGetPopUp
