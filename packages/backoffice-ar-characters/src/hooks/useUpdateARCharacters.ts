import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IFormInput } from 'src/types'

type IProps = {
  characterId: string
}

const useUpdateARCharacters = (props: IProps) => {
  const data = useMutation(async (payload: IFormInput) => {
    return await services.ARCharactersOnRequestUpdateDetailARCharacters(payload, props.characterId)
  })
  return data
}

export default useUpdateARCharacters
