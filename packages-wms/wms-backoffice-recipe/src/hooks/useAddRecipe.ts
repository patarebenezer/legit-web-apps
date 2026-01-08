import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddRecipe } from '../types'

const useAddRecipe = () => {
  const data = useMutation(async (payload: IPropsAddRecipe) => {
    return await services.recipeOnrequestAdd(payload)
  })
  return data
}

export default useAddRecipe
