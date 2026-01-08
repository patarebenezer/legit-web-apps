import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

type IProps = {
  coinID?: string
}

const useExportFile = (props: IProps) => {
  const data = useMutation(async (payload: IPropsExportFile) => {
    return await services.coinsOnrequestExportListHistory(props.coinID, payload)
  })
  return data
}

export default useExportFile
