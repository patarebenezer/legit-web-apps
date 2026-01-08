import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailRaffles = (props: { rafflesId: string }) => {
  const { rafflesId } = props

  const data = useQuery(
    ['raffles-detail', rafflesId],
    async () => {
      return await services.rafflesOnRequestDetail({ rafflesId })
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDetailRaffles
