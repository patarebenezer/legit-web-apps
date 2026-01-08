import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

interface IProps {
  surveyId: string
}

const useExportFileHistoryGeneral = (props: IProps) => {
  const { surveyId } = props

  const data = useMutation(async (payload: IPropsExportFile) => {
    return await services.GeneralOnrequestExportListHistory(payload, surveyId)
  })
  return data
}

export default useExportFileHistoryGeneral
