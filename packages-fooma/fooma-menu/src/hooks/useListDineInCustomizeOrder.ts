import { useMutation } from '@tanstack/react-query'
import { IPayloadGetListDineInVariant } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * detail product with variant
 * @returns
 */
const useListDineInCustomizeOrder = () => {
  const data = useMutation(['get-list-dinein-customize-order'], (props: IPayloadGetListDineInVariant) => {
    return services.getDetailProductWithVariant(props)
  })

  return data
}

export default useListDineInCustomizeOrder
