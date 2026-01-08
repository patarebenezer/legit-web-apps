import * as services from 'src/service'
import { useMutation } from '@tanstack/react-query'

/* Type Imports */
import type { IPropsShipTransferOut } from 'src/types'

const useShipTransferOut = () => {
  const data = useMutation(async (params: IPropsShipTransferOut) => {
    return await services.transferOutOnrequestShip(params)
  })

  return data
}

export default useShipTransferOut
