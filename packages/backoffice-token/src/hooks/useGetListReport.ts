import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

type IProps = {
  tokenId: string
}

const useGetListReport = (props: IProps) => {
  const { tokenId } = props
  const data = useQuery(['list-report'], () => {
    return services.refundOnrequestListReportTable(tokenId)
  })
  return data
}

export default useGetListReport
