import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListParamsWarehouse, IListResponseWarehouse } from 'src/types'

const useGetWarehouse = (props: IListParamsWarehouse) => {
  const { page, pageSize, idOdooWarehouse, code, name, vendor, sitesCode } = props

  const data = useQuery<IListResponseWarehouse>(
    ['dataTableWarehouse', page, pageSize, idOdooWarehouse, code, name, vendor, sitesCode],
    async () => {
      const filter = {
        idOdooWarehouse: idOdooWarehouse,
        code: code,
        name: name,
        vendor: vendor,
        sitesCode: sitesCode
      }
      const { data: axiosData } = await services.getDataWarehouse(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetWarehouse
