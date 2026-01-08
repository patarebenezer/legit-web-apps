import { useQuery } from '@tanstack/react-query'
import * as services from '../services'

const useExportTaskOutlet = (props: any) => {
  const data = useQuery(
    ['download-outlet', props],
    () => {
      return services.downloadTaskForOutlet(props)
    },
    {
      enabled: !!props?.exportType,
      onSuccess: res => {
        const fileName = `Task_For_Outlet_Detail${props.exportType === 'EXCEL' ? '.xlsx' : '.csv'}`
        const url = window.URL.createObjectURL(new Blob([res?.data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', fileName)
        document.body.appendChild(link)
        link.click()
        link.remove()
      }
    }
  )
  return data
}

export default useExportTaskOutlet
