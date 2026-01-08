import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddEditDepartement } from '../types'

type IProps = {
  id: string
}

const useEditDepartement = (props: IProps) => {
  const { id } = props

  const data = useMutation(async (payload: IPropsAddEditDepartement) => {
    return await services.departementOnrequestUpdate(payload, id)
  })
  return data
}

export default useEditDepartement
