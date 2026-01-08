import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropRequestAddPrinter } from '../types'

type IProps = {
  id: string
}

const useUpdatePrinter = (props: IProps) => {
  const { id } = props

  const data = useMutation(async (payload: IPropRequestAddPrinter) => {
    return await services.onRequestUpdatePrinter(payload, id)
  })
  return data
}

export default useUpdatePrinter
