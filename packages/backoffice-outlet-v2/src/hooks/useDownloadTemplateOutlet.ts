import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useDownloadTemplateOutlet = () => {
  const data = useMutation(
    async () => {
      const payload = {
        type: 'EXCEL'
      }
      return await services.downloadTemplateOutlet(payload)
    },
    {
      onSuccess: res => {
        if (res) {
          const fileName = `Template_Upload_Outlet.xlsx`
          const url = window.URL.createObjectURL(new Blob([res?.data]))
          const link = document.createElement('a')
          link.href = url
          link.setAttribute('download', fileName)
          document.body.appendChild(link)
          link.click()
          link.remove()
        }
      }
    }
  )

  return data
}

export default useDownloadTemplateOutlet
