import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { bodyParamsSchedulerPut } from 'src/types'

const useUpdateScheduler = () => {
  const data = useMutation(async (payload: bodyParamsSchedulerPut) => {
    const { data: axiosData } = await services.putSchedule(payload)
    return axiosData
  })
  return data
}

export default useUpdateScheduler
