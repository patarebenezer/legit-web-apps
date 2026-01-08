import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddMenu } from '../types'

type IProps = {
  id: string
}

const useUpdatedMenu = (props: IProps) => {
  const { id } = props

  const data = useMutation(async (payload: IPropsAddMenu) => {
    return await services.onRequestUpdateMenu(payload, id)
  })
  return data
}

export default useUpdatedMenu
