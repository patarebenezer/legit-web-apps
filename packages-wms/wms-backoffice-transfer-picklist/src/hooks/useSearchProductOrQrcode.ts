/* Third Party Imports */
import * as services from 'src/service'
import { useMutation } from '@tanstack/react-query'

/* Type Imports */
import type { TParamsGetProductByBasketCode } from 'src/types'

const useSearchProductOrQrcode = () => {
  const data = useMutation(async (params: TParamsGetProductByBasketCode) => {
    return await services.searchOrQrcodeProduct(params)
  })

  return data
}

export default useSearchProductOrQrcode
