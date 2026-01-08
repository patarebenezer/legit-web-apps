import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPayloadAddSites } from '../types'

type IProps = {
  sitesId: string
}

const usePostEditSite = (props: IProps) => {
  const { sitesId } = props

  const data = useMutation(async (payload: IPayloadAddSites) => {
    return await services.postEditSite(sitesId, payload)
  })
  return data
}

export default usePostEditSite
