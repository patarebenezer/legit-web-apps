import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  warehouseTypeId: number
}

const useGetDetailVariant = (props: IProps) => {
  const { warehouseTypeId } = props

  const data = useQuery(
    ['detail-stock-location', warehouseTypeId],
    async () => {
      return await services.stockLocationOnrequestDetail(warehouseTypeId)
    },
    {
      enabled: warehouseTypeId !== -99
    }
  )
  return data
}

export default useGetDetailVariant
