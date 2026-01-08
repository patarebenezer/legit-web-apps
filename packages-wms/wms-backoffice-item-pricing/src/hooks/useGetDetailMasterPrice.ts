import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  productId: number
}

const useGetDetailMasterPrice = (props: IProps) => {
  const { productId } = props
  const data = useQuery(['get-detail-master-price', productId], async () => {
    const { data: axiosData } = await services.getDetailMasterPriceApi(productId)
    return axiosData
  })

  return data
}

export default useGetDetailMasterPrice
