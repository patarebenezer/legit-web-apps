import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IFormInput } from 'src/types'

const useAddNotification = () => {
  const data = useMutation(async (payload: IFormInput) => {
    return await services.ARCharactersOnRequestAddARCharacters(payload)
  })
  return data
}

export default useAddNotification
