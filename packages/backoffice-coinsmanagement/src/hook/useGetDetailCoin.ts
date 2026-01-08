import { useQuery } from '@tanstack/react-query'
import { IPropsDetailCoin } from 'src/types'
import * as services from '../service/index'

const useGetDetailCoin = (props: IPropsDetailCoin) => {
  const { coinID } = props

  const data = useQuery(
    ['coin-detail', coinID],
    async () => {
      return await services.coinOnRequestDetailProgram({ coinID })
    },
    {
      refetchOnWindowFocus: false,
      enabled: Boolean(coinID)
    }
  )
  return data
}

export default useGetDetailCoin
