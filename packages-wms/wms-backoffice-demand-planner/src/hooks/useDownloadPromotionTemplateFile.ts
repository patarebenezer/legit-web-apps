import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

const useDownloadPromotionTemplateFile = () => {
  const data = useMutation(async () => {
    const response = await services.demandPlannerOnRequestDownloadPromotionTemplateFile()
    if (![200, 201].includes(response?.status)) {
      return Promise.reject('An error occurred while downloading template file')
    }
    return response.data
  })
  return data
}

export default useDownloadPromotionTemplateFile
