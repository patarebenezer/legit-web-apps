import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiActiveJobPickListResponse } from '../types'

const useGetActiveJobPickList = () => {
  const data = useQuery<IApiActiveJobPickListResponse>(['job-pick-list-active'], async () => {
    const { data: axiosData } = await services.jobPickListOnRequestGetActiveJobPickList()
    return axiosData
  })

  return data
}

export default useGetActiveJobPickList
