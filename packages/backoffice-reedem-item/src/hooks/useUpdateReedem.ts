import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsReedem } from 'src/types'

type IProps = {
  reedemItemId: string | undefined
}

const useUpdateReedem = (props: IProps) => {
  const data = useMutation(async (payload: IPropsReedem) => {
    return await services.reedemOnRequestUpdateItem(payload, props.reedemItemId)
  })
  return data
}

export default useUpdateReedem
