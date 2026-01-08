import type { IFormattedResponse } from '../../types'

export interface IProps {
  id: string
  data?: IFormattedResponse | null
  onSuccessSubmit: () => void
}
