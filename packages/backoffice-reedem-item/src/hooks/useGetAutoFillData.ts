import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetAutoFillData = (props: { voucherId: string | number }) => {
  const { voucherId } = props

  const data = useQuery(
    ['auto-fill-data', voucherId],
    async () => {
      return await services.reedemOnRequestGetAutoFill({ voucherId })
    },
    {
      enabled: Boolean(voucherId) && voucherId !== -99
    }
  )
  return data
}

export default useGetAutoFillData
