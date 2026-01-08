import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

const useExportFile = () => {
  return useMutation(async (payload: IPropsExportFile) => await services.preferencesOnRequestExportList(payload))
}

export default useExportFile
