import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsGift } from '../types'

const useAddGift = () => {
  const data = useMutation(async (payload: IPropsGift) => {
    return await services.rafflesOnRequestAddGift(payload)
  })
  return data
}

export default useAddGift
