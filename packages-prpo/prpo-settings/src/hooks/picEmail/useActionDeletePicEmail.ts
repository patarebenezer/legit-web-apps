import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'
import { IPayloadDeletePicEmail } from 'src/types'

const useActionDeletePicEmail = () => {
  const data = useMutation(async (payload: IPayloadDeletePicEmail) => {
    return await services.deletePic(payload)
  })
  return data
}

export default useActionDeletePicEmail
