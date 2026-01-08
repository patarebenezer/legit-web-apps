import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsListToggle } from 'src/types'

const useUpdateMasterPriceGroup = () => {
  const data = useMutation(async (payload: { groupPriceList: IPropsListToggle[] }) => {
    return await services.updateListMasterPriceGroupApi(payload)
  })
  return data
}

export default useUpdateMasterPriceGroup
