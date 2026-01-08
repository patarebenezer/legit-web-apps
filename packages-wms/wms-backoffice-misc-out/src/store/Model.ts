import type { TApiScanBasketResponse } from 'src/types'

export interface IState {
  scannedData: TApiScanBasketResponse['data'] | null
}
