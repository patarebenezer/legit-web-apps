import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { MenuPriceUpdated } from 'src/types'

const useEditPrice = () => {
  const data = useMutation(
    async ({
      menuTemplatePricing,
      menuTemplateId
    }: {
      menuTemplatePricing: Array<MenuPriceUpdated>
      menuTemplateId: string
    }) => {
      return await services.menuTemplateOnEditPrice({ menuTemplatePricing, menuTemplateId })
    }
  )
  return data
}

export default useEditPrice
