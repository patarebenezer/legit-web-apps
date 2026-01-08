import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailDepartementResponse } from 'src/types'

type IProps = {
  id: string
}

const useGetDetailDepartement = (props: IProps) => {
  const { id } = props

  const data = useQuery<IApiDetailDepartementResponse>(
    ['departement-detail', id],
    async () => {
      const { data: axiosData } = await services.departementOnrequestDetail(id)
      return axiosData
    },
    {
      enabled: Boolean(id),
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailDepartement
