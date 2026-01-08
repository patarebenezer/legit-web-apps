import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
type IProps = {
  transferPickListId: string
  productInventoryId: string
}

const useGetSepcificRecommendationQty = () => {
  const data = useMutation(async (props: IProps) => {
    const { transferPickListId, productInventoryId } = props
    const { data: axiosData } = await services.getRecommendationSpecificLocation(transferPickListId, productInventoryId)
    return axiosData
  })
  return data
}

export default useGetSepcificRecommendationQty
