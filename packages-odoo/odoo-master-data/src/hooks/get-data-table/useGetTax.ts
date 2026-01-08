import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListParamsTax, IListResponseTax } from 'src/types'

const useGetTax = (props: IListParamsTax) => {
  const { page, pageSize, idOdoo, name, amountType, amount, active } = props

  const data = useQuery<IListResponseTax>(
    ['dataTableTax', page, pageSize, idOdoo, name, amountType, amount, active],
    async () => {
      const filter = {
        idOdoo: idOdoo,
        name: name,
        amountType: amountType,
        amount: amount,
        active: active
      }
      const { data: axiosData } = await services.getDataTax(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetTax
