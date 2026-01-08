import { useQuery } from '@tanstack/react-query'
import * as services from '../../../service/index'
import { IApiResponseSyncPoScpLines } from 'src/types'

interface IProps {
  poNumDesc: string | undefined
  siteCode: string | undefined
}

const useGetListTable = (props: IProps) => {
  const { poNumDesc, siteCode } = props
  const data = useQuery<IApiResponseSyncPoScpLines>(
    ['syncposcp-list-lines', poNumDesc, siteCode],
    async () => {
      const filter = {
        site_code: siteCode ?? '',
        po_num_desc: poNumDesc ?? ''
      }

      const { data: axiosData } = await services.poSyncScpListLine(filter)

      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
