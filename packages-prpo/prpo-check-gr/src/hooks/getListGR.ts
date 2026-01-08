import { useQuery } from '@tanstack/react-query'
import * as services from '../service'
import { IListGR } from 'src/types'

interface IProps {
  site_code: string
  po_num: string
}
const useGetListGR = (props: IProps) => {
  const { po_num, site_code } = props
  const data = useQuery<IListGR[]>(
    ['grcheck-list', po_num, site_code],
    async () => {
      const params = {
        po_num,
        site_code
      }

      if (po_num === '' && site_code === '') {
        return null
      } else {
        const { data: axiosData } = await services.listGR(params)
        return axiosData.result
      }
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListGR
