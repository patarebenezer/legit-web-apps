import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDorprize } from '../types'

type IProps = {
  rafflesId: string
}

const useUpdateRaffles = (props: IProps) => {
  const { rafflesId } = props

  const data = useMutation(async (payload: IPropsDorprize) => {
    return await services.rafflesOnRequestUpdate(payload, rafflesId)
  })
  return data
}

export default useUpdateRaffles
