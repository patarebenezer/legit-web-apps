import { AxiosResponse } from 'axios'
import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IData } from 'src/types'

type IProps = {
  brandId: number
}

const useGetDetailBrand = (props: IProps) => {
  const { brandId } = props

  const data = useQuery<AxiosResponse<IData>>(
    ['brand-detail-brand', brandId], // format brand-table-data it namaModule-table-listData
    async () => {
      return await services.brandOnrequestDetailBrandGroup(brandId)
    },
    {
      enabled: brandId !== -99
    }
  )
  return data
}

export default useGetDetailBrand
