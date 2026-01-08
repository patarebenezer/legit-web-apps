import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  bundleId: string | null
}

const useGetListBundle = (props: IProps) => {
  const { bundleId } = props

  const data = useQuery(
    ['bundle-list-table-data', bundleId],
    async () => {
      const filter = {
        bundleId: bundleId
      }

      const { data: axiosData } = await services.voucherBundleOnRequestBundlingList(filter)
      return axiosData
    },
    { refetchOnWindowFocus: false }
  )
  return data
}

export default useGetListBundle
