import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'
import { orderBy } from 'lodash'

const useGetListPersona = () => {
  const data = useQuery(['userwms-list-persona'], async () => {
    const response = await services.userOnRequestGetPersonaList()
    if (!response) return Promise.reject('An error occurred while fetching persona list')
    return { data: orderBy(response.data.data, ['persona']) }
  })

  return data
}

export default useGetListPersona
