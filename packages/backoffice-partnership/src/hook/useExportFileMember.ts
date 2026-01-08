import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

type IProps = {
  partnershipId: string
}

const useExportFileMember = (props: IProps) => {
  const { partnershipId } = props
  const data = useMutation(async (payload: IPropsExportFile) => {
    return await services.partnershipOnrequestExportListPartnershipMember(payload, partnershipId)
  })
  return data
}

export default useExportFileMember
