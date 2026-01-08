import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

const useExportFileGeneral = () => {
  const data = useMutation(async (payload: IPropsExportFile) => {
    return await services.GeneralOnrequestExportList(payload)
  })
  return data
}

export default useExportFileGeneral
