import { useQuery } from '@tanstack/react-query'
import { IPropsDetailVariant } from 'src/types'
import * as services from '../service/index'

const useGetDetailVariant = (prop: IPropsDetailVariant) => {
  const { variantId, enabled, onSuccess } = prop
  const { data, refetch } = useQuery(
    ['detail-variant', variantId],
    () => {
      return services.variantOnrequestDetailVariant(variantId)
    },
    {
      enabled,
      keepPreviousData: true,
      onSuccess
    }
  )
  return { data, refetch }
}

export default useGetDetailVariant
