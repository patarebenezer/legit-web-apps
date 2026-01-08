import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  outletId: number
  templateId: string
}

const useGetDetailMessage = (props: IProps) => {
  const { outletId, templateId } = props

  const data = useQuery(
    ['detail-message', outletId, templateId],
    async () => {
      return await services.outletOnrequestDetailMessage(outletId, templateId)
    },
    {
      enabled: Boolean(outletId && templateId)
    }
  )
  return data
}

export default useGetDetailMessage
