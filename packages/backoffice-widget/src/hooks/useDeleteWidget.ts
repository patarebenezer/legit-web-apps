import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDeleteWidget } from '../types'

const useDeleteWidget = () => {
  const data = useMutation(async (payload: IPropsDeleteWidget) => {
    return await services.widgetOnrequestDelete(payload)
  })
  return data
}

export default useDeleteWidget
