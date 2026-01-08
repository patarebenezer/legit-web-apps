import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { PayloadAddMenuTemplate } from 'src/types'

export type Props = {
  menuTemplateId: string
  payload: PayloadAddMenuTemplate
}

const useUpdateMenuTemplate = () => {
  const data = useMutation(async (props: Props) => {
    return await services.onUpdateMenuTemplate(props)
  })
  return data
}

export default useUpdateMenuTemplate
