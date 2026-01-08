import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListParamsPaymentTerms, IListResponsePaymentTerms } from 'src/types'

const useGetPaymentTerms = (props: IListParamsPaymentTerms) => {
  const { page, pageSize, name, idOdoo, sitesCode, active } = props

  const data = useQuery<IListResponsePaymentTerms>(
    ['dataTablePaymentTerms', page, pageSize, idOdoo, name, sitesCode, active],
    async () => {
      const filter = {
        idOdoo: idOdoo,
        name: name,
        sitesCode: sitesCode,
        active: active
      }
      const { data: axiosData } = await services.getDataPaymentTerms(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetPaymentTerms
