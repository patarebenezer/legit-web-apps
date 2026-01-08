import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { GetPriceResponse } from 'src/types'

interface IProps {
  id: string
}

const useGetDatatablePriceMenuTemplate = (props: IProps) => {
  const { id } = props

  const data = useQuery(
    [id],
    async () => {
      const filter = {
        menuTemplateId: id || ''
      }

      const { data: axiosData } = await services.menuTemplateListPrice(filter)
      return axiosData as GetPriceResponse
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDatatablePriceMenuTemplate
