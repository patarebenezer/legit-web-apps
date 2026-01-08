import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

interface IProps {
  surveyId: string
}

const useExportFileHistory = (props: IProps) => {
  const { surveyId } = props

  const data = useMutation(async (payload: IPropsExportFile) => {
    return await services.NPSOnrequestExportListHistory(payload, surveyId)
  })
  return data
}

export default useExportFileHistory
