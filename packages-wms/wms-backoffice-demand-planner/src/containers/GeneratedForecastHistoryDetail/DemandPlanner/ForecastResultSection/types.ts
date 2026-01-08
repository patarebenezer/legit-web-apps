import type { IFormattedResponse } from '../../types'

export interface IProps {
  data?: IFormattedResponse | null
  generatedId: string
  isInActivePeriod: boolean
  refetch: () => void
}
