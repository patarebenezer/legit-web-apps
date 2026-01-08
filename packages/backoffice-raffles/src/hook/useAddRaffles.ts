import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDorprize } from '../types'

const useAddRaffles = () => {
  const data = useMutation(async (payload: IPropsDorprize) => {
    return await services.rafflesOnRequestAdd(payload)
  })
  return data
}

export default useAddRaffles
