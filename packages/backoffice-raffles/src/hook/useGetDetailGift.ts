import { useQuery } from '@tanstack/react-query'
import { IPropsDetailGift } from 'src/types'
import * as services from '../service/index'

const useGetDetailGift = (props: IPropsDetailGift) => {
  const { giftId } = props

  const data = useQuery(
    ['gift-detail', giftId],
    async () => {
      return await services.rafflesOnRequestDetailGift({ giftId })
    },
    {
      enabled: giftId !== ' -99' || giftId !== undefined
    }
  )
  return data
}

export default useGetDetailGift
