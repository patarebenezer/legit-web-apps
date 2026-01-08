import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetDetailVariantCategory = (id: number) => {
  const payload = {
    variantCategoryId: id
  }
  const data = useQuery(
    ['detail-variant-category'],
    () => {
      return services.onRequestDetailVariantCategory(payload)
    },
    {
      refetchOnWindowFocus: false,
      enabled: false
    }
  )
  return data
}

export default useGetDetailVariantCategory
