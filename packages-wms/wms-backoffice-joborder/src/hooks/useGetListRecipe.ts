import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

/* Type Imports */
import type { IApiRecipeListResponse, IPropsListRecipe } from 'src/types'

const useGetListRecipe = (props: IPropsListRecipe) => {
  const data = useQuery<IApiRecipeListResponse>(['job-order-list-recipe', props], async () => {
    const { data: axiosData } = await services.jobOrderOnRequestGetListRecipe(props)
    return axiosData
  })

  return data
}

export default useGetListRecipe
