import { useQuery } from '@tanstack/react-query'
import { IPropsDetailARCharactersID } from 'src/types'
import * as services from '../service/index'

const useGetDetailARNotification = (props: IPropsDetailARCharactersID) => {
  const { characterId } = props

  const data = useQuery(
    ['ar-character-detail', characterId],
    async () => {
      return await services.ARCharactersOnRequestDetailARCharacters({ characterId })
    },
    {
      enabled: Boolean(characterId)
    }
  )
  return data
}

export default useGetDetailARNotification
