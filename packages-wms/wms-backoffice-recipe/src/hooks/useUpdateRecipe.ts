import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddRecipe } from '../types'

type IProps = {
  recipeProductId: string
}

const useUpdateRecipe = (props: IProps) => {
  const { recipeProductId } = props

  const data = useMutation(async (payload: IPropsAddRecipe) => {
    return await services.recipeOnrequestUpdate(payload, recipeProductId)
  })
  return data
}

export default useUpdateRecipe
