import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'

interface IProps {
  params: string
}

const useSyncTable = () => {
  const data = useMutation(async (payload: IProps) => {
    const { data: axiosData } = await services.syncDataTable(payload.params)
    return axiosData
  })
  return data
}

export default useSyncTable
