import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  variantCategoryId: number
}

const useDetailVariantCategory = (props: IProps) => {
  const { variantCategoryId } = props

  const data = useQuery(
    [variantCategoryId],
    async () => {
      const filter = {
        variantCategoryId: variantCategoryId
      }

      const { data: axiosData } = await services.vcOnDetailVariantCategory(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useDetailVariantCategory
