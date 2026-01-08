import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsExportFile } from 'src/types'

type IProps = {
  id: string
  menu: string
}

const useExportFile = (props: IProps) => {
  const data = useMutation(async (payload: IPropsExportFile) => {
    switch (props.menu) {
      case 'COIN_HISTORY':
        return await services.customerCoinHistoryExport(props?.id, payload)
      case 'TOKEN_HISTORY':
        return await services.customerTokenHistoryExport(props?.id, payload)
      case 'DELIVERY_ADDRESS':
        return await services.customerDeliveryAddressExport(props?.id, payload)
      case 'FAVORITE':
        return await services.customerFavoriteExport(props?.id, payload)
      case 'PREFERENCES':
        return await services.customerPreferenceExport(props?.id, payload)
      case 'TRANSACTION':
        return await services.customerTransactionExport(props?.id, payload)
      case 'CUSTOMER_LIST':
        return await services.customerListExport(payload)
      case 'MENU_RECOMENDATION':
        return await services.customerMenuRecomendation(props?.id, payload)

      default:
        break
    }
  })
  return data
}

export default useExportFile
