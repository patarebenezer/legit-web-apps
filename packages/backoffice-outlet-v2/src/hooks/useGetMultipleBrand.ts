import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  outletId: number
}

const useGetMultipleBrand = (props: IProps) => {
  const { outletId } = props

  const data = useQuery(
    ['multiple-brands', outletId],
    async () => {
      return await services.outletV2OnrequestMultipleBrand(outletId)
    },
    {
      enabled: outletId !== -99,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetMultipleBrand
