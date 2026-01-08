import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDeleteWidgetItem } from '../types'

const useDeleteWidgetItem = () => {
  const data = useMutation(async (payload: IPropsDeleteWidgetItem) => {
    return await services.widgetOnrequestDeleteItem(payload)
  })
  return data
}

export default useDeleteWidgetItem
