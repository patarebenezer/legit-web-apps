import { IPropsImportFileInject } from 'src/types'
import * as services from '../service/index'
import { useMutation } from '@tanstack/react-query'

const useImportInputWinner = () => {
  const data = useMutation(async (payload: IPropsImportFileInject) => {
    return await services.tokenORequestImportInputWinner(payload)
  })
  return data
}

export default useImportInputWinner
