import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useMasterJenisPengeluaran = () => {
  const data: any = useQuery(['master-jenis-pengeluaran'], () => {
    return services.getJenisPengeluaran()
  })
  return data
}

export default useMasterJenisPengeluaran
