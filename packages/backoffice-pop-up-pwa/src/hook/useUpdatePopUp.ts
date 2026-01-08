import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsPopUpPWA } from '../types'

type IProps = {
  id: string
}

const useUpdatePopUp = (props: IProps) => {
  const { id } = props

  const data = useMutation(async (payload: IPropsPopUpPWA) => {
    return await services.popUpPWAOnRequestUpdate(payload, id)
  })
  return data
}

export default useUpdatePopUp
