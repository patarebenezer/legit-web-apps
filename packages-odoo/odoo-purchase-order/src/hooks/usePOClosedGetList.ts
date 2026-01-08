import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListParamsPOClosed, IListResponsePOClosed } from '../types'

const usePOClosedGetList = (props: IListParamsPOClosed) => {
  const { page, pageSize, numberPO, sitesCode } = props

  const data = useQuery<IListResponsePOClosed>(
    ['POClosed', page, pageSize, numberPO, sitesCode],
    async () => {
      const filter = {
        sitesCode: sitesCode,
        numberPO: numberPO
      }
      const { data: axiosData } = await services.POClosedGetList(page, pageSize, filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default usePOClosedGetList
