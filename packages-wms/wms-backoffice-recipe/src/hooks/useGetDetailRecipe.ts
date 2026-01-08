import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailRecipeResponse } from 'src/types'

type IProps = {
  recipeProductId: string
}

const useGetDetailRecipe = (props: IProps) => {
  const { recipeProductId } = props

  const data = useQuery<IApiDetailRecipeResponse>(
    ['recipe-wms-detail', recipeProductId], // format brand-table-data it namaModule-table-listData
    async () => {
      return await services.recipeOnrequestDetail(recipeProductId)
    },
    {
      enabled: recipeProductId !== '',
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailRecipe
