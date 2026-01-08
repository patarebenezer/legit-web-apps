import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'
import { IFormAddPicEmail } from 'src/types'

const useActionAddPicEmail = () => {
  const data = useMutation(async (payload: IFormAddPicEmail) => {
    return await services.createPicEmail(payload)
  })
  return data
}

export default useActionAddPicEmail
