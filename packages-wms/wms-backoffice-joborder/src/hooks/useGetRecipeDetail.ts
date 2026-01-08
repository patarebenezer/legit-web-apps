import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiRecipeDetailResponse } from '../types'

type IProps = {
  recipeId?: string
}

const useGetListRecipe = (props: IProps) => {
  const { recipeId } = props

  const data = useQuery<IApiRecipeDetailResponse>(
    ['job-order-recipe-detail', recipeId],
    async () => {
      const { data: axiosData } = await services.jobOrderOnRequestGetRecipeDetail(recipeId as string)
      return axiosData
    },
    {
      enabled: Boolean(recipeId),
      retry: false
    }
  )

  return data
}

export default useGetListRecipe
