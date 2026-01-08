import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsSubmit } from '../types'

type TProps = {
  sites: string
}

const usePostSubmitPettyCash = (props: TProps) => {
  const { sites } = props
  const data = useMutation(async (payload: IParamsSubmit) => {
    return await services.postSubmitPettyCash(payload, sites)
  })
  return data
}

export default usePostSubmitPettyCash
