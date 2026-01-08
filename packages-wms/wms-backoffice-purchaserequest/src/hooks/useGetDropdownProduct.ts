import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseProduct } from '../types'

interface IProps {
  code: string
  name: string
}

const useGetDropdownProduct = (props: IProps) => {
  const { code, name } = props
  const data = useQuery<IApiResponseProduct>(['product-dropdown-list', name, code], async () => {
    const filter = {
      name: name,
      code: code
    }
    return await services.getDropdownProductList(filter)
  })
  return data
}

export default useGetDropdownProduct
