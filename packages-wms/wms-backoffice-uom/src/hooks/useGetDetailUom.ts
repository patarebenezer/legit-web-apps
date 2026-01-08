import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IAPIResponseDetail } from '../types'

type IProps = {
  unitOfMeasureId: string
}

const useGetDetailUom = (props: IProps) => {
  const { unitOfMeasureId } = props

  const data = useQuery<IAPIResponseDetail>(
    ['detail-uom', unitOfMeasureId],
    async () => {
      return await services.uomOnrequestDetail(unitOfMeasureId)
    },
    {
      enabled: unitOfMeasureId !== ''
    }
  )
  return data
}

export default useGetDetailUom
