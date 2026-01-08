import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListParamsPartner, IListResponsePartner } from 'src/types'

const useGetPartner = (props: IListParamsPartner) => {
  const { page, pageSize, idOdooPartner, code, name, ref } = props

  const data = useQuery<IListResponsePartner>(
    ['dataTablePartner', page, pageSize, idOdooPartner, code, name, ref],
    async () => {
      const filter = {
        idOdooPartner: idOdooPartner,
        code: code,
        name: name,
        ref: ref
      }
      const { data: axiosData } = await services.getDataPartner(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetPartner
