export interface IProps {
  onDetected: (result: string) => void
  onError?: (error: string | Error) => void
  openModal: boolean
}
