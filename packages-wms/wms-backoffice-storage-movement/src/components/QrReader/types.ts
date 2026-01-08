export type IProps = {
  onDetected: (_result: string) => void
  onError?: (_error: string | Error) => void
}
