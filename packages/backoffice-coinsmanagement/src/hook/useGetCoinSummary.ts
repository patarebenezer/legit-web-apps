import { useQuery } from '@tanstack/react-query'
import { IPropsDetailCoin } from 'src/types'
import * as services from '../service/index'

const useGetCoinSummary = (props: IPropsDetailCoin) => {
  const { coinID } = props

  const data = useQuery(
    ['coin-summary', coinID],
    async () => {
      return await services.coinsOnRequestCoinSummary({ coinID })
    },
    {
      enabled: coinID !== '-99'
    }
  )
  return data
}

export default useGetCoinSummary
