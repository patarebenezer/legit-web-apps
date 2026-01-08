import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'

interface IProps {
  poNum: any
}

const useGetListTable = (props: IProps) => {
  const { poNum } = props

  const data = useQuery<any>(
    ['vendor-confirmation-request', poNum],
    async () => {
      const filter = { po_num: poNum }
      const { data: axiosData } = await services.tablePoGetList(filter)
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable
