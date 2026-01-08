import { useMutation } from '@tanstack/react-query'
import * as services from '../services'

const useDownloadSummary = () => {
  const data = useMutation(
    async () => {
      return await services.downloadSummary()
    },
    {
      onSuccess: res => {
        const fileName = `Campaign_Attendance_Summary.xlsx`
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

export default useDownloadSummary
