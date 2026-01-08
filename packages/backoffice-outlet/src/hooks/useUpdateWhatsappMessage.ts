import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IDataWA } from 'src/types'

type IProps = {
  outletId: number
  templateId: string
}

const useUpdateWhatsappMessage = (props: IProps) => {
  const { outletId, templateId } = props
  const data = useMutation(async (payload: IDataWA) => {
    return await services.outletOnrequestUpdateWhatsappMessage(outletId, templateId, payload)
  })
  return data
}

export default useUpdateWhatsappMessage
