import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDeleteDraft = () => {
  const data = useMutation(async (salesOrderId: string) => {
    return await services.deleteDraftSalesOrder(salesOrderId)
  })
  return data
}

export default useDeleteDraft
