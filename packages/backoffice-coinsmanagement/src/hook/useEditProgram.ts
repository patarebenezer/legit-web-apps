import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddProgram } from '../types'

type IProps = {
  coinID: string
}

const useEditProgram = (props: IProps) => {
  const { coinID } = props

  const data = useMutation(async (payload: IPropsAddProgram) => {
    return await services.coinsOnrequestUpdate(payload, coinID)
  })
  return data
}

export default useEditProgram
