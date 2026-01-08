import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'

interface IProps {
  rfq_num: any
  site_code: any
  user_id: any
  approver_id: any
}

const usetGetListDirectRfqApproval = (props: IProps) => {
  const { site_code, rfq_num, user_id, approver_id } = props

  const data = useQuery<any>(
    ['rfqApprovalDirect-list', site_code, rfq_num, user_id, approver_id],
    async () => {
      const newPayload = {
        rfq_num: rfq_num,
        site_code: site_code,
        user_id: user_id,
        approver_id: approver_id
      }

      if (rfq_num === undefined && site_code === undefined && user_id === undefined && approver_id === undefined) {
        return ''
      } else {
        const { data: axiosData } = await services.rfqGetApprovalDirect(newPayload)
        return axiosData.result
      }
    },
    { keepPreviousData: true }
  )
  return data
}

export default usetGetListDirectRfqApproval
