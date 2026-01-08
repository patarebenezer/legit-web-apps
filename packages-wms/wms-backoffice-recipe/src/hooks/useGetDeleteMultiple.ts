import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IDeleteRecipeMultiple } from '../types'

const useGetDeleteMultiple = () => {
  const data = useMutation(async (payload: IDeleteRecipeMultiple) => {
    return await services.recipeOnrequestDeleteMultiple(payload)
  })
  return data
}

export default useGetDeleteMultiple
