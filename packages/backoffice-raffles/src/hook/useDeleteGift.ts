import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDetailGift } from '../types'

const useDeleteGift = () => {
  const data = useMutation(async (payload: IPropsDetailGift) => {
    return await services.rafflesOnRequestDeleteGift(payload)
  })
  return data
}

export default useDeleteGift
