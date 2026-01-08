import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

import type { IPropsGetListProduct } from 'src/types'

const useGetProductItem = (props: IPropsGetListProduct) => {
  const data = useQuery(['recipe-dropdown', props], async () => {
    return await services.getProduct(props)
  })

  return data
}

export default useGetProductItem
