import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'

interface IProps {
  paged: boolean
  PageNumber: number
  PageSize: number
  QuerySearch: string
  whseCode: string
}

const useGetListUom = (props: IProps) => {
  const { PageNumber, PageSize, QuerySearch, paged, whseCode } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<any>(
    ['getListUom', PageNumber, PageSize, QuerySearch, paged, whseCode],
    async () => {
      const filter = {
        paged,
        PageNumber,
        PageSize,
        QuerySearch
      }

      const { data: axiosData } = await services.uomNewGetList(userData.user_whse.default_site_code, whseCode, filter)

      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListUom
