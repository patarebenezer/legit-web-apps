import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailPopUp = (props: { id: string }) => {
  const { id } = props

  const data = useQuery(
    ['pop-up-pwa-detail', id],
    async () => {
      return await services.popUpPWAOnRequestDetail({ id })
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDetailPopUp
