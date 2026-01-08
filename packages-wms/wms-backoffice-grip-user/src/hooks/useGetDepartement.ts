import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'
import { IApiDepartementListResponse } from 'src/types'

const useGetListDepartement = () => {
  const data = useQuery<IApiDepartementListResponse>(['userwms-list-departement'], async () => {
    const response = await services.userOnRequestGetDepartementList()
    if (!response) return Promise.reject('An error occurred while getting role list')
    return response.data
  })

  return data
}

export default useGetListDepartement
