import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IDeleteRecipe } from '../types'

const useDeleteRecipe = () => {
  const data = useMutation(async (payload: IDeleteRecipe) => {
    return await services.recipeOnrequestDelete(payload)
  })
  return data
}

export default useDeleteRecipe
