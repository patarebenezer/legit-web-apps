import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsArActivity } from 'src/types'

const useAddActivity = () => {
  const data = useMutation(async (payload: IPropsArActivity) => {
    return await services.arOnRequestAddActivity(payload)
  })
  return data
}

export default useAddActivity
