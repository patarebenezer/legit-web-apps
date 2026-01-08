import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'
import { IFormUpdatePicEmail } from 'src/types'

const useActionUpdatePicEmail = () => {
  const data = useMutation(async (payload: IFormUpdatePicEmail) => {
    return await services.updatePicEmail(payload)
  })
  return data
}

export default useActionUpdatePicEmail
